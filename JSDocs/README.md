# PokeIQ JSDoc

Run `npm ci` and `npm run jsdocs` from the repository root. The frontend and backend JSDoc configs and page introductions live in this directory. Generated sites live in `generated/frontend` and `generated/backend`; regenerate them instead of editing the HTML by hand. Each build replaces both generated sites only after successful generation, so renamed pages and navigation do not linger.

With the dev stack running on port 3000, open the [frontend](http://localhost:3000/jsdocs/frontend/) or [backend](http://localhost:3000/jsdocs/backend/) documentation. Deployment planning lives in [DEPLOYMENT.md](../infra/DEPLOYMENT.md).

## Comment conventions

- Use one `@file` summary to explain what a source file owns. Add `@module` for a named group of related APIs.
- Put JSDoc beside public functions, React components, hooks, and meaningful internal contracts. Skip trivial statements and callbacks whose behavior is already obvious.
- Describe behavior first. Then use `@param`, `@returns`, and `@throws` where they communicate the contract. Use `Promise<T>` for async returns and `[name]` or `[name=default]` for optional parameters.
- For React components, document the props the caller supplies and use `React.ReactElement` or `React.ReactNode` for the actual return contract.
- Describe surprising behavior such as retries, state changes, network access, or local-only restrictions. Add examples when they help explain an API.
- Storybook files can document their example states. Test and Storybook configuration files are documented in source and kept out of the generated app API reference.
