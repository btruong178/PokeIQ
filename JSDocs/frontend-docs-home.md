# PokeIQ frontend reference

PokeIQ runs a type-matchup quiz entirely in the browser. The bundled roster and type chart supply the defender and its incoming damage relations.

## Follow a round

1. The setup form selects one type, two distinct types, or a random Pokémon. The quiz owns three phases: setup, playing, and revealed.
2. The board starts with all 18 attacking types in Unselected. Desktop players drag types between zones. At 768px and below, players add and remove types with the zone picker. A placed type’s multiplier can be switched in a dual-type round.
3. The answer reducer handles individual moves, multiplier changes, bulk moves, and resets. Bulk edits first count the types that would change.
4. Grading multiplies incoming damage factors for each defending type. Hints report expected counts, misplaced attackers, and incorrect multipliers. Submission scores the current placements and allows another attempt.
5. Confirming Give up reveals the full key alongside the original score. Starting another round clears the answers.

## Implementation references

- [Quiz components](module-DamageRelations-Quiz.html) — setup, review, bulk edits, and answer reveal.
- [Bundled data and lookups](module-DamageRelations-Logic.html) — selection and type records.
- [Answer reducer](module-DamageRelations-Reducers.html) and [bulk moves](module-QuizBulkMoves.html) — board structure and updates.
- [Grading](module-QuizGrading.html) — defensive multipliers, zone feedback, and score.
- [Drag-and-drop components](module-DamageRelations-ReactDND.html) — desktop and mobile interactions.

Run `npm run storybook` from the repository root after installing the web dependencies. Open **PokeIQ / App** for the complete flow, or **Damage Relations Quiz / QuizReview** to explore a partially answered Fire/Flying round. In that example Ground is correctly placed, Rock needs a higher multiplier, and Grass belongs in another zone.
