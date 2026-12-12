/**
 * @file Creates and validates the tables required by DynamoDB Local. Never runs in AWS mode.
 * @module DynamoDBLocalInit
 */
import { setTimeout as delay } from 'node:timers/promises';
import { CreateTableCommand, DescribeTableCommand, DynamoDBClient, ListTablesCommand, waitUntilTableExists } from '@aws-sdk/client-dynamodb';
import { getDynamoDBConfig } from '../config.js';

const config = getDynamoDBConfig();
if (config.mode !== 'local') {
    throw new Error('Local table initialization cannot run in AWS mode.');
}
const client = new DynamoDBClient({ ...config.client, maxAttempts: 1 });

/**
 * Waits for DynamoDB Local to start accepting requests.
 * @returns {Promise<void>} Resolves when the database responds.
 * @throws {Error} If the database remains unavailable after all retries.
 */
async function waitForDatabase() {
    for (let attempt = 1; attempt <= 30; attempt += 1) {
        try {
            await client.send(new ListTablesCommand({ Limit: 1 }), { abortSignal: AbortSignal.timeout(1000) });
            return;
        } catch (error) {
            if (attempt === 30) {
                throw new Error('DynamoDB Local is not reachable. Check that it is running and DYNAMODB_ENDPOINT is correct.', { cause: error });
            }
            await delay(1000);
        }
    }
}

/**
 * Creates a table if needed and validates its existing partition key.
 * @param {string} TableName - Configured DynamoDB table name.
 * @param {string} key - Partition key attribute name.
 * @param {("N"|"S")} type - DynamoDB number or string attribute type.
 * @returns {Promise<void>} Resolves once the expected table is ready.
 * @throws {Error} If the table cannot be created or its schema differs.
 */
async function ensureTable(TableName, key, type) {
    try {
        await client.send(new CreateTableCommand({
            TableName,
            AttributeDefinitions: [{ AttributeName: key, AttributeType: type }],
            KeySchema: [{ AttributeName: key, KeyType: 'HASH' }],
            BillingMode: 'PAY_PER_REQUEST',
        }));
    } catch (error) {
        if (error.name !== 'ResourceInUseException') throw error;
    }
    await waitUntilTableExists(
        { client, maxWaitTime: 15, minDelay: 1, maxDelay: 2 }, { TableName },
    );
    const { Table: schema } = await client.send(new DescribeTableCommand({ TableName }));
    if (!schema || schema.KeySchema?.length !== 1
        || schema.KeySchema[0].AttributeName !== key || schema.KeySchema[0].KeyType !== 'HASH'
        || !schema.AttributeDefinitions?.some(attr => attr.AttributeName === key && attr.AttributeType === type)) {
        throw new Error(`Existing local table ${TableName} does not match the expected key schema.`);
    }
    console.log(`Local table ready: ${TableName}`);
}

try {
    await waitForDatabase();
    await ensureTable(config.tables.pokemon, 'id', 'N');
    await ensureTable(config.tables.types, 'name', 'S');
} finally {
    client.destroy();
}
