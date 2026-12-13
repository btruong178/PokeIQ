import { expect, test } from 'vitest';
import { getAnswerKey, gradeRound } from './grade-round.js';
import { defaultResponseState } from './quiz-defaults.js';
import { userResponseReducer } from './quiz-response-reducer.js';

test('Fire/Flying combines weaknesses, resistances, immunity and cancellation', () => {
    const expected = { Rock: 'x4', Grass: 'x0.25', Fire: 'x0.5', Water: 'x2', Ground: 'x0', Ice: 'x1' };
    expect(getAnswerKey(['Fire', 'Flying'])).toMatchObject(expected);
    expect(getAnswerKey(['Flying', 'Fire'])).toEqual(getAnswerKey(['Fire', 'Flying']));
});

test('grading separates misplaced types, wrong multipliers and unanswered types', () => {
    let board = defaultResponseState;
    for (const [typeToMove, effectiveness, multiplier] of [
        ['Ground', 'Immune-To', 'x0'], ['Rock', 'Weak-To', 'x2'], ['Grass', 'Weak-To', 'x4'],
    ]) {
        board = userResponseReducer(board, { command: 'MOVE_TYPE', payload: { typeToMove, effectiveness, multiplier } });
    }
    const result = gradeRound(['Fire', 'Flying'], board);
    expect(result).toMatchObject({ correct: 1, remaining: 15, total: 18 });
    expect(result.zones.find(zone => zone.name === 'Weak-To')).toEqual({
        name: 'Weak-To', expected: 3, misplaced: ['Grass'], wrongMultiplier: ['Rock'],
    });
});

test('all 18 correct against Fire earn a perfect score', () => {
    const board = {
        unSelected: { 'N/A': [] },
        'Immune-To': { x0: [] },
        'Resistant-To': { 'x0.5': ['Fire', 'Grass', 'Ice', 'Bug', 'Steel', 'Fairy'], 'x0.25': [] },
        'Normally-Damaged': { x1: ['Normal', 'Fighting', 'Flying', 'Poison', 'Ghost', 'Electric', 'Psychic', 'Dragon', 'Dark'] },
        'Weak-To': { x2: ['Ground', 'Rock', 'Water'], x4: [] },
    };
    const result = gradeRound(['Fire'], board);
    expect(result).toMatchObject({ correct: 18, remaining: 0, total: 18 });
    expect(result.zones.map(zone => zone.expected)).toEqual([0, 6, 9, 3]);
});
