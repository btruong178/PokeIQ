# PokeIQ

PokeIQ is a web app for practicing Pokémon type matchups. In the Damage Relations Quiz, drag types into the right effectiveness groups for a single type, a dual type, or a randomly selected Pokémon.

The app uses React, Express, and [PokeAPI](https://pokeapi.co/). Local development runs in Docker with DynamoDB Local. You don't need an AWS account, AWS credentials, or an environment file.

## Run locally

Install Docker with Compose v2 and Node.js 24 with npm. Start Docker, then run these commands from the repository root:

```bash
npm run docker:dev -- --build
npm run docker:seed
```

Open [http://localhost:3000](http://localhost:3000). Docker starts the frontend, backend, and local database in the `pokeiq-dev` Compose project.

### Load quiz data

The backend initializes the local tables at startup. Run `npm run docker:seed` separately to initialize or validate the tables and load all 18 types and Pokémon IDs 1–1025 from PokeAPI. Seeding requires internet access but no AWS credentials. You can rerun it safely; records are replaced by their keys, not duplicated.

### Everyday commands

| Command | What it does |
| --- | --- |
| `npm run docker:dev` | Start the dev stack again |
| `npm run docker:dev -- --build` | Build and start the dev stack |
| `npm run docker:seed` | Initialize and seed local DynamoDB |
| `npm run docker:logs` | Check logs if startup fails |
| `npm run docker:down` | Stop the stack without deleting local data |
| `npm run docker:reset` | Remove PokeIQ dev containers, locally built service images, networks, and volumes |

**Warning:** Reset permanently deletes local DynamoDB data and Compose-managed volumes.

If a port is busy, try `POKEIQ_FRONTEND_PORT=3001 POKEIQ_BACKEND_PORT=8081 npm run docker:dev -- --build` and open [http://localhost:3001](http://localhost:3001). To change the default ports, edit the `ports` entries for `frontend` and `backend` in `infra/compose.dev.yaml`; the defaults are `3000` and `8080`, respectively.

## Project layout

- `apps/web`: React app, quiz features, shared UI, and Storybook examples.
- `apps/api`: Express API, DynamoDB access, and local initialization and seeding.
- `infra`: Docker Compose, the DynamoDB Local image, and [deployment planning](infra/DEPLOYMENT.md).
- `JSDocs`: Documentation configuration and generated frontend and backend references.

Within `apps/web/src/features/damage-relations-quiz/`, `components/` renders the form and board, `drag-drop/` handles drag interactions, and `api/` reads Pokémon and type records. The `model/` directory owns quiz modes, type selection, and the answer-board reducer. To change how a round starts, begin with `model/quiz-modes.js`.

## Developer docs

- **Storybook:** Run `npm --prefix apps/web ci`, then `npm run storybook`. Open [http://localhost:6006](http://localhost:6006).
- **JSDoc:** [Frontend JSDoc](http://localhost:3000/jsdocs/frontend/) · [Backend JSDoc](http://localhost:3000/jsdocs/backend/). These open in your browser while the local dev stack is running. If you changed the frontend port, use that port in the URL. To regenerate, run `npm ci`, then `npm run jsdocs`. See the [JSDoc guide](JSDocs/README.md) for layout and commenting conventions.
