/** @file Shared Fire/Flying fixtures and the real board reducer for interactive stories. */
import { useReducer } from 'react';
import { DndProvider } from 'react-dnd';
import { MultiBackend } from 'react-dnd-multi-backend';
import { HTML5toTouch } from 'rdndmb-html5-to-touch';
import { defaultResponseState } from '../src/features/quiz/logic/quiz-defaults.js';
import { userResponseReducer } from '../src/features/quiz/logic/quiz-response-reducer.js';
import { getAnswerKey } from '../src/features/quiz/logic/grade-round.js';
import UnselectedZone from '../src/features/quiz/drag-drop/UnselectedZone.jsx';
import TypeEffectivenessZones from '../src/features/quiz/drag-drop/TypeEffectivenessZones.jsx';
import roster from '../src/features/quiz/data/pokemon.json';
import { toQuizPokemon } from '../src/features/quiz/logic/quiz-data.js';
import '../src/features/quiz/components/Quiz.css';

// Keep the selector small while exercising both single and dual defenders.
const exampleIds = new Set([1, 6, 17, 25, 95, 130, 133, 906]);
export const examples = roster.filter(entry => exampleIds.has(entry.id)).map(toQuizPokemon);
export const charizard = examples.find(entry => entry.id === 6);
export const defenderTypes = charizard.type;

// Ground is correct, Rock needs 4×, and Grass belongs in Resistant-To at ¼×.
export const partialBoard = [
    ['Ground', 'Immune-To', 'x0'],
    ['Rock', 'Weak-To', 'x2'],
    ['Grass', 'Weak-To', 'x2'],
].reduce((board, [typeToMove, effectiveness, multiplier]) =>
    userResponseReducer(board, { command: 'MOVE_TYPE', payload: { typeToMove, effectiveness, multiplier } }),
defaultResponseState);

/**
 * Build a fully assigned round from the real chart. For a zero score, swap
 * neutral attacks to immunity and send every other attack to neutral.
 * @param {boolean} correct - Whether every placement should match the answer key.
 * @returns {Object} A completed board with all attacking types assigned.
 */
function completedBoard(correct) {
    const board = structuredClone(defaultResponseState);
    board.unSelected['N/A'] = [];
    for (const [type, answer] of Object.entries(getAnswerKey(defenderTypes))) {
        const multiplier = correct ? answer : answer === 'x1' ? 'x0' : 'x1';
        const groups = Object.values(board).find(zone => Object.hasOwn(zone, multiplier));
        groups[multiplier].push(type);
    }
    return board;
}

export const perfectBoard = completedBoard(true);
export const incorrectBoard = completedBoard(false);
export const mobileViewport = { viewport: { value: 'mobile1', isRotated: false } };

/** Start each interactive example with its own reducer state. */
export function useExampleBoard(initialBoard = partialBoard) {
    return useReducer(userResponseReducer, initialBoard);
}

/** Match the app’s mouse and touch backends. */
export function withDragProvider(Story) {
    return <DndProvider backend={MultiBackend} options={HTML5toTouch}><Story /></DndProvider>;
}

/** Interactive dual-type board with an optional drag preview layer. */
export function BoardExample({ children }) {
    const [board, dispatch] = useExampleBoard();
    const props = { AnswerObject: board, dispatchAnswerObject: dispatch, TypeMode: 'Dual', pokemon: charizard };
    return <>
        <UnselectedZone {...props} />
        <div className="type-effectiveness-zones-container"><TypeEffectivenessZones {...props} /></div>
        {children}
    </>;
}
