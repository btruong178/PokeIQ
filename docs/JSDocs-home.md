<h1><img src="banners/jsdoc.svg" width="100%" alt="JSDoc guide for PokeIQ"></h1>

JSDoc turns comments in the JavaScript and React source into an HTML reference. Use it to look up what a function returns, which props a component accepts, or how the quiz represents a board. For interactive examples of those components, use Storybook.

## Generate and open the reference

Use Node.js 24 and npm. Run these commands from the repository root.

```sh
npm ci
npm run jsdocs:run
```

The first command installs the documentation tools. Repeat it when the root lockfile changes. The second rebuilds the reference and opens it in your default browser. You can run it without starting the app or Storybook.

To generate the files without opening a browser, run `npm run jsdocs`. If the browser does not open automatically, open `JSDocs/generated/frontend/index.html` directly. The site is a snapshot. Rebuild it after changing comments or this guide.

## Find an implementation

In the generated site's **Modules** list, start with the part of the quiz you want to understand.

- **Quiz** covers setup, review, bulk edits, and answer reveal.
- **QuizLogic** covers the bundled roster, type chart, and defender selection.
- **QuizReducers** and **QuizBulkMoves** describe the board and how moves change it.
- **QuizGrading** explains how `getAnswerKey` calculates multipliers and `gradeRound` scores placements.
- **QuizDragDrop** covers dragging and mobile selection.

## Follow a round

1. The setup form selects one type, two distinct types, or a random Pokémon. The quiz owns three phases: setup, playing, and revealed.
2. The board starts with all 18 attacking types in Unselected. Desktop players drag types between zones. On narrow screens, landscape phones, and touch-first devices, players add and remove types with the zone picker. A placed type’s multiplier can be switched in a dual-type round.
3. The answer reducer handles individual moves, multiplier changes, bulk moves, and resets. Bulk edits first count the types that would change.
4. Grading multiplies incoming damage factors for each defending type. Hints report expected counts, misplaced attackers, and incorrect multipliers. Submission scores the current placements and allows another attempt.
5. Confirming Give up reveals the full key alongside the original score. Starting another round clears the answers.

## Update the reference

Edit the comment immediately above the implementation in `apps/web/src/`. Describe the behavior, document inputs with `@param`, and use `@returns` and `@throws` where applicable. For a component, describe its props and callbacks. Follow the surrounding module's naming conventions so the entry appears with related code.

This guide, `docs/JSDocs-home.md`, also supplies the generated homepage. The generator reads `JSDocs/jsdoc.frontend.json` to determine which files to include. If an entry is missing, check the source path and exclusions, rebuild, and look for the entry under its module. Generated HTML is ignored by Git and replaced on each build.
