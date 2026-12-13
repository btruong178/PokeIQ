# PokeIQ

PokeIQ is a static app for practicing Pokémon type matchups. Choose a single type, a dual type, or a random Pokémon and place attacking types into effectiveness groups.

## Tech stack

[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Node.js](https://img.shields.io/badge/Node.js-5FA04E?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Storybook](https://img.shields.io/badge/Storybook-FF4785?logo=storybook&logoColor=white)](https://storybook.js.org/)
[![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)

## Run locally

Use Node.js 24 and npm. From the repository root run:

```sh
npm ci --prefix apps/web
npm start
```

Open [localhost:3000](http://localhost:3000). Run `npm test` to check the quiz and `npm run build` to create the production files in `apps/web/build/`.


## Development references

- Run `npm run storybook` to browse components at [localhost:6006](http://localhost:6006), or `npm run storybook:build` for the static component reference. See the [Storybook guide](docs/Storybook-home.md).
- Run `npm ci` then `npm run jsdocs:run` to generate and view the JSDocs in your default browser. See the [JSDoc guide](docs/JSDocs-home.md).


## Production build

Use Node.js 24 and run these commands from the repository root.

```sh
npm ci --prefix apps/web
npm run release:check
```

This runs lint, tests, and the production build in order. For a site hosted at the domain root, upload the contents of `apps/web/build/` with `index.html` at the bucket root. Upload hashed assets before replacing the HTML. Keep older assets available while cached pages still reference them.
