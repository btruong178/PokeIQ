# PokeIQ Frontend Documentation

This documentation site covers the React frontend for PokeIQ.

It includes:
- Top-level application structure
- Pages and reusable UI components
- Quiz-related components and logic
- Frontend utility modules

## Scope

The frontend is responsible for rendering the PokeIQ user interface, managing client-side routing, and supporting quiz interactions and user flows.

## Main Areas

- App bootstrapping and routing
- Page components
- `apps/web/src/features/damage-relations-quiz/`: quiz components, styles, Storybook examples, selection logic, and drag-and-drop behavior
- Frontend utilities

## Adding a feature

Keep feature-specific components, styles, and stories together under `apps/web/src/features/<feature-name>/`. Use relative imports within the feature; share utilities or assets only when another feature needs them. Put application setup in `app/`, route-level pages in `pages/`, and reusable UI or hooks in `shared/`. General styles and media live in `styles/` and `assets/`.

## Local development and Storybook

Run `npm run docker:dev -- --build` at the repository root to start the app. The frontend dev server proxies API requests to the backend in Compose; the backend uses DynamoDB Local. Run `npm run storybook` to browse isolated components, or `npm run storybook:build` for the static build. The CheckBackend stories simulate health and do not require a database.
