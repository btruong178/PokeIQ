/**
 * @file Loads the quiz datasets from PokeAPI into DynamoDB Local. Never writes to AWS.
 * @module DynamoDBLocalSeed
 */
import { setTimeout as delay } from 'node:timers/promises';
import { capitalizeFirstLetter } from '../../shared/strings.js';
import { getDynamoDBConfig } from '../config.js';
import { DynamoDBService } from '../service.js';

const POKEAPI = 'https://pokeapi.co/api/v2';
const CONCURRENCY = 8;
const TYPE_COUNT = 18;
const POKEMON_COUNT = 1025;

/**
 * Fetches a PokeAPI record and retries transient errors.
 * @param {string} resource - Resource path, for example `type/10`.
 * @returns {Promise<Object>} Parsed JSON record.
 * @throws {Error} If the response cannot be fetched or parsed within the retry limit.
 */
async function fetchRecord(resource) {
    const url = `${POKEAPI}/${resource}/`;
    for (let attempt = 1; ; attempt += 1) {
        try {
            const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
            if (response.ok) return await response.json();
            throw Object.assign(new Error(`HTTP ${response.status}`), { status: response.status });
        } catch (error) {
            const permanent = error.status && error.status < 500 && error.status !== 429;
            if (permanent || attempt === 3) {
                throw new Error(`Could not fetch ${resource} from PokeAPI: ${error.message}`, { cause: error });
            }
        }
        await delay(500 * 2 ** (attempt - 1));
    }
}

/**
 * Fetches a sequential set of IDs in bounded concurrent groups.
 * @template T
 * @param {number} count - Number of IDs to fetch, starting at 1.
 * @param {function(number): Promise<T>} loadItem - Fetches and maps one ID.
 * @returns {Promise<T[]>} Mapped records in ID order.
 */
async function fetchDataset(count, loadItem) {
    const items = [];
    for (let i = 1; i <= count; i += CONCURRENCY) {
        const size = Math.min(CONCURRENCY, count - i + 1);
        items.push(...await Promise.all(Array.from({ length: size }, (_, offset) => loadItem(i + offset))));
    }
    return items;
}

/**
 * Fetches both datasets before upserting them by their table keys.
 * @returns {Promise<void>} Resolves after both tables are seeded.
 * @throws {Error} If running in AWS mode, fetching data fails, or a write fails.
 */
async function main() {
    const config = getDynamoDBConfig();
    if (config.mode !== 'local') throw new Error('Seeding is only allowed in local DynamoDB mode.');
    console.log(`Fetching ${TYPE_COUNT} types and ${POKEMON_COUNT} Pokémon from PokeAPI…`);
    const types = await fetchDataset(TYPE_COUNT, async id => {
        const { name, damage_relations } = await fetchRecord(`type/${id}`);
        if (!name || !damage_relations) throw new Error(`Invalid data for type ${id}.`);
        return { id, name, damage_relations };
    });
    const pokemon = await fetchDataset(POKEMON_COUNT, async id => {
        const { forms, types: entries } = await fetchRecord(`pokemon/${id === 25 ? 'pikachu' : id}`);
        const names = entries?.map(entry => entry.type?.name);
        if (!forms?.[0]?.name || !names?.length || names.some(name => !name)) {
            throw new Error(`Invalid data for Pokémon ${id}.`);
        }
        return {
            id,
            name: capitalizeFirstLetter(forms[0].name),
            type: names.map(capitalizeFirstLetter).join('/'),
        };
    });

    const db = new DynamoDBService(config);
    try {
        await db.batchPutItems(db.tables.types, types);
        await db.batchPutItems(db.tables.pokemon, pokemon);
        console.log(`Seed complete: ${types.length} types and ${pokemon.length} Pokémon.`);
    } finally {
        db.ddbClient.destroy();
    }
}

try {
    await main();
} catch (error) {
    console.error(`Seed failed: ${error.message} Fix the error and rerun npm run docker:seed.`);
    process.exitCode = 1;
}
