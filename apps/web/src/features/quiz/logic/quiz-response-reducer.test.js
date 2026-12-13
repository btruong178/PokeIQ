import { expect, test } from 'vitest';
import { defaultResponseState } from './quiz-defaults.js';
import { userResponseReducer } from './quiz-response-reducer.js';

test.each([
    ['Weak-To', 'x2', 'x4'],
    ['Resistant-To', 'x0.5', 'x0.25'],
])('moving and switching in %s preserves previous boards', (zone, first, second) => {
    const placed = userResponseReducer(defaultResponseState, {
        command: 'MOVE_TYPE',
        payload: { typeToMove: 'Fire', effectiveness: zone, multiplier: first },
    });
    const toggle = (state, multiplier) => userResponseReducer(state, {
        command: 'SWITCH_MULTIPLIER', payload: { type: 'Fire', multiplier },
    });
    const switched = toggle(placed, first);
    expect(defaultResponseState.unSelected['N/A']).toContain('Fire');
    expect(placed.unSelected['N/A']).not.toContain('Fire');
    expect(placed[zone][first]).toEqual(['Fire']);
    expect(switched[zone][first]).toEqual([]);
    expect(switched[zone][second]).toEqual(['Fire']);
    expect(toggle(switched, second)).toEqual(placed);
    expect(userResponseReducer(switched, { command: 'RESET' })).toEqual(defaultResponseState);
});
