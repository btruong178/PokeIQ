/** @file Shared Fire/Flying fixtures and the real board reducer for interactive stories. */
import { useReducer } from 'react';
import { DndProvider } from 'react-dnd';
import { MultiBackend } from 'react-dnd-multi-backend';
import { HTML5toTouch } from 'rdndmb-html5-to-touch';
import { defaultResponseState } from '../src/features/damage-relations-quiz/logic/quiz-defaults.js';
import { userResponseReducer } from '../src/features/damage-relations-quiz/logic/quiz-response-reducer.js';
import { getDualType } from '../src/features/damage-relations-quiz/logic/quiz-data.js';
import '../src/features/damage-relations-quiz/components/DamageRelationsQuiz.css';

export const defenderTypes = ['Fire', 'Flying'];
export const charizard = { id: 6, name: 'Charizard', type: defenderTypes, dmg_data: getDualType(...defenderTypes) };

// Ground is correct, Rock needs 4×, and Grass belongs in Resistant-To at ¼×.
export const partialBoard = [
    ['Ground', 'Immune-To', 'x0'],
    ['Rock', 'Weak-To', 'x2'],
    ['Grass', 'Weak-To', 'x2'],
].reduce((board, [typeToMove, effectiveness, multiplier]) =>
    userResponseReducer(board, { command: 'MOVE_TYPE', payload: { typeToMove, effectiveness, multiplier } }),
defaultResponseState);

export function useExampleBoard() {
    return useReducer(userResponseReducer, partialBoard);
}

export function withDragProvider(Story) {
    return <DndProvider backend={MultiBackend} options={HTML5toTouch}><Story /></DndProvider>;
}
