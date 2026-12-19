<h1><img src="banners/storybook.svg" width="100%" alt="Storybook guide for PokeIQ"></h1>

Storybook lets you run React components in isolation. A **story** opens a component in a particular state, such as a perfect score or a partially filled board. You can inspect that state without playing through a quiz first. For function signatures and data structures, see the [JSDoc guide](JSDocs-home.md).

## Run Storybook locally

Use Node.js 24 and npm. From the repository root, install the web dependencies and start Storybook.

```sh
npm ci --prefix apps/web
npm run storybook
```

If you already installed the web dependencies during app setup, skip the first command. Open [localhost:6006](http://localhost:6006) and leave the terminal running. Storybook updates as you edit components and stories. Press **Ctrl+C** to stop it. The app server on port 3000 can stay off.

## Explore a round

Select a component in the sidebar. Its **Docs** page groups the examples and describes the component. Select an individual story to interact with it. Where available, **Controls** changes props and **Actions** shows logged callbacks.

| What to inspect | Where to start |
| --- | --- |
| Complete quiz flow | [App → Homepage](http://localhost:6006/?path=/story/pokeiq-app--homepage) |
| Feedback after a correct submission | [QuizReview → Perfect Round](http://localhost:6006/?path=/story/quiz-quizreview--perfect-round) |
| The revealed answers for a completed board | [AnswerKey → Perfect Score](http://localhost:6006/?path=/story/quiz-answerkey--perfect-score) |
| Adding or removing attacks on a narrow screen | [TypeEffectivenessZones → Mobile Picker](http://localhost:6006/?path=/story/quiz-react-dnd-typeeffectivenesszones--mobile-picker) |

To compare two kinds of mistakes, open **QuizReview → Submitted**. In this Fire/Flying round, Ground is correct, Rock belongs in its current zone but needs 4×, and Grass belongs in the resistant zone at ¼×. Open **Zone Hints** to see how the same board looks before submission.

## Add or update a story

1. Edit the component's adjacent `*.stories.jsx` file under `apps/web/src/`. The default export identifies the component and its sidebar location. Each named story export defines one example.
2. Use `args` for preset props. For interactive boards, reuse the fixtures, reducer, and drag provider in `apps/web/.storybook/quiz-examples.jsx`.
3. When an example needs a user action, add a `play` function that performs the action and checks the result. See `QuizReview.stories.jsx` for dialogs rendered outside the story canvas.
4. Run `npm test` to render stories and run their interaction checks in jsdom. Check layout, dragging, keyboard navigation, and the **Accessibility** panel in a browser as well.

## Build a static reference

Run `npm run storybook:build` from the repository root. Serve the resulting `apps/web/storybook-static/` directory through a local HTTP server or static host. Rebuild after changes to refresh this copy. The production quiz build uses a separate directory.
