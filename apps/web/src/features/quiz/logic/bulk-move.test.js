import { expect, test } from 'vitest';
import { availableTypes } from './quiz-data.js';
import { defaultResponseState } from './quiz-defaults.js';
import { userResponseReducer } from './quiz-response-reducer.js';
import { typesToMove } from './bulk-move.js';

function move(board, source, destination, multiplier) {
    return userResponseReducer(board, { command: 'BULK_MOVE', payload: { source, destination, multiplier } });
}

test('moving Unselected preserves existing answers and does not mutate the board', () => {
    const board = userResponseReducer(defaultResponseState, {
        command: 'MOVE_TYPE', payload: { typeToMove: 'Rock', effectiveness: 'Weak-To', multiplier: 'x4' },
    });
    const result = move(board, 'unSelected', 'Normally-Damaged', 'x1');
    expect(result['Normally-Damaged'].x1).toEqual(availableTypes.filter(type => type !== 'Rock'));
    expect(result['Weak-To'].x4).toEqual(['Rock']);
    expect(board.unSelected['N/A']).toHaveLength(17);
    expect(move(result, 'Weak-To', 'unSelected', 'N/A').unSelected['N/A']).toEqual(['Rock']);
});

test('whole-quiz and same-zone moves count only changed types and can clear a round', () => {
    const board = move(defaultResponseState, 'all', 'Resistant-To', 'x0.25');
    const selection = { source: 'all', destination: 'Resistant-To', multiplier: 'x0.25' };
    expect(typesToMove(board, selection)).toHaveLength(0);
    expect(move(board, 'all', 'Resistant-To', 'x0.25')).toBe(board);
    const updated = move(board, 'Resistant-To', 'Resistant-To', 'x0.5');
    expect(updated['Resistant-To']).toEqual({ 'x0.5': availableTypes, 'x0.25': [] });
    expect(move(updated, 'all', 'unSelected', 'N/A')).toEqual(defaultResponseState);
});
