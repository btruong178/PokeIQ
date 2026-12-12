/**
 * @file Grades incoming type damage using the defender’s current types.
 * @module QuizGrading
 */
import { availableTypes, getType } from './quiz-data.js';

/**
 * Gets one attacking type's damage factor against a single defending type.
 * @param {string} attacker - Attacking type name as stored in the chart.
 * @param {module:DamageRelations-Logic~DamageRelations} relations - Defender's damage relations.
 * @returns {number} 0, 0.5, 1, or 2.
 */
function incomingFactor(attacker, relations) {
    const matches = entry => entry.name === attacker;
    if (relations.no_damage_from.some(matches)) return 0;
    if (relations.double_damage_from.some(matches)) return 2;
    if (relations.half_damage_from.some(matches)) return 0.5;
    return 1;
}

/**
 * Combine each attacking type’s incoming factors across the defender’s types. Immunity takes precedence through multiplication by zero.
 * @param {string[]} defenderTypes - One or two valid defending type names.
 * @returns {Object.<string, string>} All 18 display names mapped to exact board multipliers such as x0 or x4.
 * @throws {Error} If a defender type is missing or unknown.
 */
export function getAnswerKey(defenderTypes) {
    const charts = defenderTypes.map(name => getType(name).damage_relations);
    return Object.fromEntries(availableTypes.map(type => {
        const attacker = type.toLowerCase();
        const factor = charts.reduce((product, chart) => product * incomingFactor(attacker, chart), 1);
        return [type, `x${factor}`];
    }));
}

/**
 * @typedef {Object} ZoneFeedback
 * @property {string} name - Board zone name.
 * @property {number} expected - Number of attackers that belong in this zone.
 * @property {string[]} misplaced - Assigned attackers that belong in another zone.
 * @property {string[]} wrongMultiplier - Attackers in this zone with the wrong factor.
 */

/**
 * @typedef {Object} RoundGrade
 * @property {Object.<string, string>} key - Correct multiplier for each attacker.
 * @property {number} correct - Exact matches across all zones.
 * @property {number} total - Number of attacking types.
 * @property {number} remaining - Unassigned attackers.
 * @property {module:QuizGrading~ZoneFeedback[]} zones - One summary per effectiveness zone in board order.
 */

/**
 * Grade the current placements without modifying the board. Unplaced types contribute zero to the score.
 * @param {string[]} defenderTypes - One or two defending types.
 * @param {module:DamageRelations-Reducers~responseState} board - Current answer buckets.
 * @returns {module:QuizGrading~RoundGrade} Score, answer key, and per-zone feedback.
 */
export function gradeRound(defenderTypes, board) {
    const key = getAnswerKey(defenderTypes);
    const zones = [];
    let correct = 0;
    for (const [name, groups] of Object.entries(board)) {
        if (name === 'unSelected') continue;
        const expected = Object.values(key).filter(multiplier => Object.hasOwn(groups, multiplier)).length;
        const misplaced = [];
        const wrongMultiplier = [];
        for (const [multiplier, types] of Object.entries(groups)) {
            for (const type of types) {
                if (key[type] === multiplier) correct++;
                else if (Object.hasOwn(groups, key[type])) wrongMultiplier.push(type);
                else misplaced.push(type);
            }
        }
        zones.push({ name, expected, misplaced, wrongMultiplier });
    }
    return { key, correct, total: availableTypes.length, remaining: board.unSelected['N/A'].length, zones };
}
