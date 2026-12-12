/**
 * @file Maintains the quiz board as players move types and change damage multipliers.
 * @module DamageRelations-Reducers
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
 * @param {module:DamageRelations-Reducers~responseState} state - Current board state.
 * @param {Object} action - Requested board update.
 * @param {("MOVE_TYPE"|"BULK_MOVE"|"RESET"|"SWITCH_MULTIPLIER")} action.command - Operation to run.
 * @param {Object} [action.payload] - MOVE_TYPE uses typeToMove, effectiveness, multiplier. SWITCH_MULTIPLIER uses type and multiplier. BULK_MOVE uses source, destination, multiplier (see {@link module:QuizBulkMoves~BulkSelection}).
 * @returns {module:DamageRelations-Reducers~responseState} Updated board, or the previous state if no action applies.
 * @description
 * Reducer function to manage the state of the answer object in the Damage Relations Quiz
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

    const masterOrder = availableTypes;

    function removeTypeFromObject(object, type) {
        for (const [effectiveness, multObj] of Object.entries(object)) {
            for (const [multiplier, array] of Object.entries(multObj)) {
                if (array.includes(type)) {
                    object[effectiveness][multiplier] = array.filter(t => t !== type);
                    break;
                }
            }
        }
        return object;
    }

    switch (action.command) {
        case 'BULK_MOVE':
            return bulkMove(state, action.payload);
        case 'MOVE_TYPE':
            const { typeToMove, effectiveness, multiplier } = action.payload;
            const newState = JSON.parse(JSON.stringify(state));
            // Remove from current location
            removeTypeFromObject(newState, typeToMove);
            const base = newState[effectiveness][multiplier];
            // Add to new location
            const unSorted = [...base, typeToMove];
            // Sort according to master order
            const sorted = [...unSorted].sort((a, b) => {
                const indexA = masterOrder.indexOf(a);
                const indexB = masterOrder.indexOf(b);
                return indexA - indexB;
            });
            newState[effectiveness][multiplier] = sorted;
            return newState;
        case 'RESET':
            console.log("Resetting answer object to default state.");
            return JSON.parse(JSON.stringify(defaultResponseState));
        case 'SWITCH_MULTIPLIER':
            const { type: typeToSwitch, multiplier: currentMultiplier } = action.payload;
            const swapObject = {
                "x0.5": "x0.25",
                "x0.25": "x0.5",
                "x2": "x4",
                "x4": "x2"
            };
            if (Object.keys(swapObject).includes(currentMultiplier)) {
                const newState = JSON.parse(JSON.stringify(state));;
                const newMultiplier = swapObject[currentMultiplier];
                removeTypeFromObject(newState, typeToSwitch);
                if (currentMultiplier === "x0.5" || currentMultiplier === "x0.25") {
                    newState["Resistant-To"][newMultiplier].push(typeToSwitch);
                } else if (currentMultiplier === "x2" || currentMultiplier === "x4") {
                    newState["Weak-To"][newMultiplier].push(typeToSwitch);
                }
                return newState;
            }
            return state;
        default:
            return state;
    }
}