/**
 * @file Reads Pokémon records and type matchups from the quiz API.
 * @module DamageRelations-Logic
 */
import axios from 'axios';

/**
 * @typedef {Object} TypeItem - The item returned from the API
 * @property {module:DamageRelations-Logic~DamageRelations} damage_relations - The damage relations data
 * @property {string} name - The name of the type
 * @property {number} id - The ID of the type
 */
/**
 * @typedef {Object} SingleTypeItem - The item for single types
 * @property {module:DamageRelations-Logic~TypeItem|null} type1 - Type data, or null if the backend has no matching record.
 */
/**
 * @typedef {Object} DualTypeItem - The item for dual types
 * @property {module:DamageRelations-Logic~TypeItem|null} type1 - First type's data, or null if not found.
 * @property {module:DamageRelations-Logic~TypeItem|null} type2 - Second type's data, or null if not found.
 */
/**
 * @typedef {Object} DamageRelations - The damage relations for a Pokémon type
 * @property {module:DamageRelations-Logic~TypeReference[]} double_damage_from - Types that deal double damage to this type
 * @property {module:DamageRelations-Logic~TypeReference[]} double_damage_to - Types that this type deals double damage to
 * @property {module:DamageRelations-Logic~TypeReference[]} half_damage_from - Types that deal half damage to this type
 * @property {module:DamageRelations-Logic~TypeReference[]} half_damage_to - Types that this type deals half damage to
 * @property {module:DamageRelations-Logic~TypeReference[]} no_damage_from - Types that deal no damage to this type
 * @property {module:DamageRelations-Logic~TypeReference[]} no_damage_to - Types that this type deals no damage to
 */
/**
 * @typedef {Object} TypeReference - Name and URL reference for a Pokémon type in each damage relation category
 * @property {string} name - The name of the type
 * @property {string} url - The URL for more information about the type
 */
/**
 * A Pokémon as used by the quiz UI.
 * @typedef {Object} Pokemon - The Pokémon object
 * @property {number} id - The Pokémon's ID
 * @property {string} name - The Pokémon's name
 * @property {string[]} type - The Pokémon's type(s)
 * @property {module:DamageRelations-Logic~SingleTypeItem|module:DamageRelations-Logic~DualTypeItem} dmg_data - Damage data keyed by type order.
 */

/**
 * Initial Pokémon state before the quiz loads a random Pokémon.
 * @typedef {Object} EmptyPokemon
 * @property {null} id - No selected Pokémon ID.
 * @property {string} name - Empty display name.
 * @property {string[]} type - Empty list of types.
 * @property {Object} dmg_data - Empty damage data.
 */

/** @typedef {module:DamageRelations-Logic~Pokemon|module:DamageRelations-Logic~EmptyPokemon} QuizPokemon */

/** @returns {Promise<module:DamageRelations-Logic~TypeItem|null>} The type record for the given name. */
export async function fetchType(name) {
    const { data } = await axios.get(`/dynamoDB-api/damage-relations/${name}`);
    return data.item;
}

/** @returns {Promise<{id: number, name: string, type: string}|null>} A random Pokémon record. */
export async function fetchPokemon() {
    const { data } = await axios.get('/dynamoDB-api/random-pokemon');
    return data.item;
}
