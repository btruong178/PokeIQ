/**
 * @file
 * @description
 * Module for interacting with DynamoDB Local or explicitly configured AWS DynamoDB.
 * @module DynamoDB
 * @see module:DynamoDB-API
 * */
import { DynamoDBClient, ListTablesCommand } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, GetCommand, BatchWriteCommand } from '@aws-sdk/lib-dynamodb';
import { logSuccess, logError } from '../shared/logger.js';
import { getDynamoDBConfig } from './config.js';

/**
 * Pokemon item stored in the Pokemon table.
 * @typedef {Object} module:DynamoDB~PokemonItem
 * @property {number} id - Pokemon ID (partition key).
 * @property {string} name - Pokemon name.
 * @property {string} type - Pokemon type string, for example "Grass/Poison".
 */

/**
 * Key object used for Pokemon table operations.
 * @typedef {Object} module:DynamoDB~PokemonKey
 * @property {number} id - Pokemon ID key.
 */

/**
 * Type reference entry used in damage relation arrays.
 * @typedef {Object} module:DynamoDB~TypeReference
 * @property {string} name - Pokemon type name.
 * @property {string} url - PokeAPI URL for the type.
 */

/**
 * Damage relation payload returned for each Pokemon type.
 * @typedef {Object} module:DynamoDB~DamageRelations
 * @property {module:DynamoDB~TypeReference[]} double_damage_from - Types that deal double damage to this type.
 * @property {module:DynamoDB~TypeReference[]} double_damage_to - Types this type deals double damage to.
 * @property {module:DynamoDB~TypeReference[]} half_damage_from - Types that deal half damage to this type.
 * @property {module:DynamoDB~TypeReference[]} half_damage_to - Types this type deals half damage to.
 * @property {module:DynamoDB~TypeReference[]} no_damage_from - Types that deal no damage to this type.
 * @property {module:DynamoDB~TypeReference[]} no_damage_to - Types this type deals no damage to.
 */

/**
 * Type item stored in the Types table.
 * @typedef {Object} module:DynamoDB~TypeItem
 * @property {number} id - Type ID.
 * @property {string} name - Type name (partition key).
 * @property {module:DynamoDB~DamageRelations} damage_relations - Type matchup data.
 */

/**
 * Key object used for Types table operations.
 * @typedef {Object} module:DynamoDB~TypeKey
 * @property {string} name - Type name key.
 */

/**
 * Union for supported item shapes written by this service.
 * @typedef {module:DynamoDB~PokemonItem|module:DynamoDB~TypeItem} module:DynamoDB~TableItem
 */

/**
 * Union for supported key shapes used by this service.
 * @typedef {module:DynamoDB~PokemonKey|module:DynamoDB~TypeKey} module:DynamoDB~TableKey
 */
/**
 * @memberof module:DynamoDB
 * @class DynamoDBService
 * @description
 * A service class that uses AWS SDK v3 with the configured local or AWS endpoint.
 * Reads quiz data, batch-writes seed data, and checks DynamoDB connectivity.
 */
export class DynamoDBService {
    /**
     * @param {module:DynamoDBConfig~DynamoDBConfig} [config] - Validated settings; defaults to the runtime environment.
     */
    constructor(config = getDynamoDBConfig()) {
        this.tables = config.tables;
        this.ddbClient = new DynamoDBClient(config.client);
        this.ddbDocClient = DynamoDBDocumentClient.from(this.ddbClient);
    }
    /**
     * @description
     * Performs a health check by listing DynamoDB tables to verify connectivity and permissions.
     * @returns {Promise<ListTablesCommandOutput>} AWS SDK response containing table names and metadata.
     * @throws {Error} If DynamoDB rejects the table-list request.
      * @example
      * const service = new DynamoDBService();
      * const tables = await service.healthCheck();
      * console.log(tables.TableNames);
     */
    async healthCheck() {
        try {
            const command = new ListTablesCommand({});
            const result = await this.ddbClient.send(command);
            logSuccess('DynamoDBService.healthCheck', 'Successfully connected to DynamoDB', result);
            return result;
        } catch (err) {
            logError('DynamoDBService.healthCheck', err);
            throw err;
        }
    }

    /**
     * @description
     * Retrieves an item from the specified DynamoDB table.
     * @param {string} tableName - The name of the table.
      * @param {module:DynamoDB~TableKey} key - The primary key object for the item to get.
      * @returns {Promise<module:DynamoDB~TableItem|null>} Resolves with the retrieved item or null.
     * @throws {Error} If DynamoDB rejects the item lookup.
      * @example
      * const service = new DynamoDBService();
      * const pokemon = await service.getItem(service.tables.pokemon, { id: 25 });
      * @example
      * const typeData = await service.getItem(service.tables.types, { name: 'fire' });
     */
    async getItem(tableName, key) {
        try {
            const params = {
                TableName: tableName,
                Key: key
            };
            const command = new GetCommand(params);
            const response = await this.ddbDocClient.send(command);
            logSuccess('DynamoDBService.getItem', 'Item retrieved successfully', { tableName, key, item: response.Item });
            return response.Item || null;
        } catch (err) {
            logError('DynamoDBService.getItem', err, { tableName, key });
            throw err;
        }
    }

    /**
     * @description
     * Upserts items in batches of 25 and retries unprocessed writes. A failed run can leave earlier batches written.
     * @param {string} tableName - The name of the table.
      * @param {module:DynamoDB~TableItem[]} items - Array of items to put into the table.
      * @returns {Promise<BatchWriteCommandOutput[]>} Responses from the batches and any retries.
     * @throws {Error} If a write fails or items remain unprocessed after retrying.
      * @example
      * const service = new DynamoDBService();
      * await service.batchPutItems(service.tables.pokemon, [
      * { id: 1, name: 'Bulbasaur', type: 'Grass/Poison' },
      * { id: 2, name: 'Ivysaur', type: 'Grass/Poison' }
      * ]);
      * @example
      * await service.batchPutItems(service.tables.types, [
      * {
      * id: 10,
      * name: 'fire',
      * damage_relations: {
      * double_damage_from: [{ name: 'water', url: 'https://pokeapi.co/api/v2/type/11/' }],
      * double_damage_to: [{ name: 'grass', url: 'https://pokeapi.co/api/v2/type/12/' }],
      * half_damage_from: [{ name: 'fire', url: 'https://pokeapi.co/api/v2/type/10/' }],
      * half_damage_to: [{ name: 'water', url: 'https://pokeapi.co/api/v2/type/11/' }],
      * no_damage_from: [],
      * no_damage_to: []
      * }
      * }
      * ]);
     */
    async batchPutItems(tableName, items) {
        try {
            const BATCH_SIZE = 25;
            const results = [];

            for (let i = 0; i < items.length; i += BATCH_SIZE) {
                const chunk = items.slice(i, i + BATCH_SIZE);

                const putRequests = chunk.map(item => ({ PutRequest: { Item: item } }));
                const command = new BatchWriteCommand({ RequestItems: { [tableName]: putRequests } });
                const response = await this.ddbDocClient.send(command);
                results.push(response);

                // Retry for any unprocessed items
                let unprocessed = response.UnprocessedItems?.[tableName] || [];
                let attempt = 0;
                while (unprocessed.length && attempt < 5) {
                    const retryResp = await this.ddbDocClient.send(new BatchWriteCommand({
                        RequestItems: { [tableName]: unprocessed }
                    }));
                    results.push(retryResp);
                    unprocessed = retryResp.UnprocessedItems?.[tableName] || [];
                    attempt++;
                    if (unprocessed.length) await new Promise(r => setTimeout(r, 2 ** attempt * 100));
                }
                if (unprocessed.length) {
                    logError('DynamoDBService.batchPutItems', new Error('UnprocessedItems remain'), {
                        tableName,
                        remaining: unprocessed.length
                    });
                    throw new Error('Failed to put all items after retries');
                }

                logSuccess('DynamoDBService.batchPutItems', 'Batch put chunk succeeded', {
                    tableName,
                    chunkIndex: Math.floor(i / BATCH_SIZE) + 1,
                    chunkSize: chunk.length
                });
            }

            return results;
        } catch (err) {
            logError('DynamoDBService.batchPutItems', err, { tableName, itemsCount: items.length });
            throw err;
        }
    }
}
