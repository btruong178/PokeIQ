# PokeIQ

PokeIQ is a web app for practicing Pokémon type matchups. In the Damage Relations Quiz, drag types into the right effectiveness groups for a single type, a dual type, or a randomly selected Pokémon.

The app uses React, Express, and [PokeAPI](https://pokeapi.co/). Local development runs in Docker with DynamoDB Local. You don't need an AWS account, AWS credentials, or an environment file.

## Run locally

Install Docker with Compose v2 and Node.js 24 with npm. Start Docker, then run this from the repository root:

```bash
npm run docker:dev -- --build
```

Open [http://localhost:3000](http://localhost:3000). Docker starts the frontend, backend, and local database.

### Load quiz data

On a fresh database, run `npm run docker:seed` from the repository root before playing. It loads all 18 types and Pokémon IDs 1–1025 from PokeAPI in one run, with no prompts. You need internet access but no AWS credentials. You can rerun it safely; records are replaced by their keys, not duplicated.

### Everyday commands

| Command | What it does |
| --- | --- |
| `npm run docker:dev` | Start the dev stack again |
| `npm run docker:logs` | Check logs if startup fails |
| `npm run docker:down` | Stop the stack without deleting local data |
| `npm run docker:reset` | Delete dev containers, locally built images, and all local DynamoDB data |

**Warning:** Reset permanently deletes local database contents. Rebuild with `npm run docker:dev -- --build`, then run `npm run docker:seed` before playing. The tables are recreated empty; nothing is seeded automatically. Docker can still reuse its build cache.

If a port is busy, try `POKEIQ_FRONTEND_PORT=3001 POKEIQ_BACKEND_PORT=8081 npm run docker:dev -- --build` and open [http://localhost:3001](http://localhost:3001).

## Project layout

- `apps/web`: React app, quiz features, shared UI, and Storybook examples.
- `apps/api`: Express API, DynamoDB access, and local initialization and seeding.
- `infra`: Docker Compose, the DynamoDB Local image, and [deployment planning](infra/DEPLOYMENT.md).
- `JSDocs`: Documentation configuration and generated frontend and backend references.

## Developer docs

- **Storybook:** Run `npm --prefix apps/web ci`, then `npm run storybook`. Open [http://localhost:6006](http://localhost:6006).
- **JSDoc:** [Frontend JSDoc](http://localhost:3000/jsdocs/frontend/) · [Backend JSDoc](http://localhost:3000/jsdocs/backend/). These open in your browser while the local dev stack is running. If you changed the frontend port, use that port in the URL. To regenerate, run `npm ci`, then `npm run jsdocs`. See the [JSDoc guide](JSDocs/README.md) for layout and commenting conventions.
