/**
 * @file Runtime configuration shared by the DynamoDB service and local table initializer.
 * @module DynamoDBConfig
 */

const localHosts = new Set(['127.0.0.1', 'localhost', '[::1]', 'dynamodb-local']);

/**
 * Validated connection settings and table names shared by the API and local tools.
 * @typedef {Object} DynamoDBConfig
 * @property {("local"|"aws")} mode - Selected database environment.
 * @property {DynamoDBClientConfig} client - Options passed to the AWS SDK client.
 * @property {{pokemon: string, types: string}} tables - Configured table names.
 */

/**
 * Resolves database settings for local development or an explicitly configured AWS runtime.
 * Local mode accepts only HTTP loopback or the Compose service and uses dummy signing values.
 * AWS mode uses the SDK credential chain and does not accept an endpoint override.
 *
 * @param {Object.<string, string>} [env=process.env] - Environment variables to read.
 * @returns {module:DynamoDBConfig~DynamoDBConfig} Validated connection and table settings.
 * @throws {Error} If the mode, table names, AWS region, or endpoint is invalid.
 */
export function getDynamoDBConfig(env = process.env) {
    const mode = env.DYNAMODB_MODE ?? 'local';
    if (mode !== 'local' && mode !== 'aws') {
        throw new Error('DYNAMODB_MODE must be local or aws.');
    }

    const pokemon = env.DYNAMODB_TABLE_NAME_POKEMON ?? (mode === 'local' ? 'pokemon' : '');
    const types = env.DYNAMODB_TABLE_NAME_TYPES ?? (mode === 'local' ? 'types' : '');
    if (!pokemon.trim() || !types.trim() || pokemon === types) {
        throw new Error('Configure two distinct DynamoDB table names.');
    }

    if (mode === 'aws') {
        if (env.DYNAMODB_ENDPOINT !== undefined) {
            throw new Error('DYNAMODB_ENDPOINT is only supported in local mode.');
        }
        if (!env.AWS_REGION?.trim()) {
            throw new Error('AWS_REGION is required in aws mode.');
        }
        return {
            mode,
            client: { region: env.AWS_REGION, ignoreConfiguredEndpoint: true },
            tables: { pokemon, types },
        };
    }

    let endpoint;
    try {
        endpoint = new URL(env.DYNAMODB_ENDPOINT ?? 'http://127.0.0.1:8000');
    } catch {
        throw new Error('DYNAMODB_ENDPOINT must be an HTTP URL for DynamoDB Local.');
    }
    if (endpoint.protocol !== 'http:' || !localHosts.has(endpoint.hostname)
        || endpoint.username || endpoint.password || endpoint.pathname !== '/'
        || endpoint.search || endpoint.hash) {
        throw new Error('DYNAMODB_ENDPOINT must use HTTP and point to loopback or dynamodb-local.');
    }

    return {
        mode,
        client: {
            endpoint: endpoint.origin,
            region: 'us-east-1',
            credentials: { accessKeyId: 'local', secretAccessKey: 'local' },
        },
        tables: { pokemon, types },
    };
}
