# PokeIQ Backend Documentation

This documentation site covers the Express backend for PokeIQ.

It includes:
- API route handlers
- DynamoDB integration code
- Backend utility modules
- Server bootstrap behavior

## Scope

The backend is responsible for serving API endpoints, interacting with DynamoDB, and handling operational concerns such as logging and health checks.

## Main Areas

- Server setup
- DynamoDB API routes
- DynamoDB service layer
- Utility helpers


## Local database

Run `npm run docker:dev -- --build` from the repository root. The backend waits for DynamoDB Local and creates `pokemon` and `types` before opening its HTTP port. The Compose endpoint is `http://dynamodb-local:8000`. The client supplies dummy signing values and never loads AWS credentials in local mode.

Use `/dynamoDB-api/health-check` to confirm connectivity. The local tables start empty; run `npm run docker:seed` to populate both from PokeAPI. The local-only entry points are `apps/api/src/dynamodb/local/init.js` and `apps/api/src/dynamodb/local/seed.js`; the backend runs initialization at startup but never seeds automatically.

AWS mode is explicit. It requires a region, two configured table names, and runtime-provided AWS authentication. It never runs local table initialization.
