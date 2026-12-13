/**
 * @file Maintains the quiz board as players move types and change damage multipliers.
 * @module QuizReducers
 */


/**
 * @typedef {Object} responseState
 * @property {Object.<string, string[]>} unSelected - Unplaced type names in the N/A bucket.
 * @property {Object.<string, string[]>} Immune-To - Attackers assigned to x0.
 * @property {Object.<string, string[]>} Resistant-To - Attackers assigned to x0.5 or x0.25.
 * @property {Object.<string, string[]>} Normally-Damaged - Attackers assigned to x1.
 * @property {Object.<string, string[]>} Weak-To - Attackers assigned to x2 or x4.
 */

import { bulkMove } from "./bulk-move.js";
import { availableTypes } from "./quiz-data.js";
import { defaultResponseState } from "./quiz-defaults.js";

/**
 * @function userResponseReducer
 * @param {module:QuizReducers~responseState} state - Current board state.
 * @param {Object} action - Requested board update.
 * @param {("MOVE_TYPE"|"BULK_MOVE"|"RESET"|"SWITCH_MULTIPLIER")} action.command - Operation to run.
 * @param {Object} [action.payload] - MOVE_TYPE uses typeToMove, effectiveness, multiplier. SWITCH_MULTIPLIER uses type and multiplier. BULK_MOVE uses source, destination, multiplier (see {@link module:QuizBulkMoves~BulkSelection}).
 * @returns {module:QuizReducers~responseState} Updated board, or the previous state if no action applies.
 * @description
 * Reducer function to manage the state of the answer object in the quiz
 * 
 * Supports commands to move types, reset the state, and switch multipliers
 * 
 * Commands:
 * - MOVE_TYPE: Moves a type to a new effectiveness category and multiplier
 * - BULK_MOVE: Applies one move from a zone or the whole quiz to a destination bucket.
 * - RESET: Resets the answer object to its default state
 * - SWITCH_MULTIPLIER: Switches a type's multiplier within its effectiveness category
 * 
 * @example
 * // Example action to move a type
 * dispatchAnswerObject({
 * command: 'MOVE_TYPE',
 * payload: { typeToMove: 'Fire', effectiveness: 'Weak-To', multiplier: 'x2' }
 * });
 * @example
 * // Example action to reset the answer object
 * dispatchAnswerObject({
 * command: 'RESET'
 * });
 * @example
 * // Example action to switch a type's multiplier (Applicable only for 'Resistant-To' and 'Weak-To' categories)
 * dispatchAnswerObject({
 * command: 'SWITCH_MULTIPLIER',
 * payload: {
 * type: 'Water',
 * multiplier: 'x2'
 * }
 * });
 */
export const userResponseReducer = (state, action) => {
    switch (action.command) {
        case 'BULK_MOVE':
            return bulkMove(state, action.payload);
        case 'RESET':
            return defaultResponseState;
        case 'MOVE_TYPE': {
            const { typeToMove, effectiveness, multiplier } = action.payload;
            return moveType(state, typeToMove, effectiveness, multiplier);
        }
        case 'SWITCH_MULTIPLIER': {
            const { type, multiplier } = action.payload;
            const next = pairedMultiplier[multiplier];
            if (!next) return state;
            const zone = Object.hasOwn(state['Weak-To'], next) ? 'Weak-To' : 'Resistant-To';
            return moveType(state, type, zone, next);
        }
        default:
            return state;
    }
};

/** Alternate factors for dual defenders, keyed by the currently displayed factor. */
export const pairedMultiplier = { 'x0.5': 'x0.25', 'x0.25': 'x0.5', x2: 'x4', x4: 'x2' };

/** Move one type without mutating previous answers or the initial board. */
function moveType(state, type, zone, multiplier) {
    const next = structuredClone(state);
    for (const buckets of Object.values(next)) {
        for (const types of Object.values(buckets)) {
            const index = types.indexOf(type);
            if (index !== -1) types.splice(index, 1);
        }
    }
    const destination = next[zone][multiplier];
    destination.push(type);
    destination.sort((a, b) => availableTypes.indexOf(a) - availableTypes.indexOf(b));
    return next;
}
