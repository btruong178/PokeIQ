/**
 * @file Selects types and applies a bulk edit to an answer board.
 * @module QuizBulkMoves
 */
import { availableTypes } from './quiz-data.js';

/**
 * @typedef {Object} BulkSelection
 * @property {string} source - A board zone, unSelected, or all for the entire round.
 * @property {string} destination - A board zone or unSelected.
 * @property {string} multiplier - A bucket in the destination, such as x2 or N/A.
 */
/**
 * Preview a move, excluding types already in the exact destination bucket.
 * @param {module:DamageRelations-Reducers~responseState} board - Current answer buckets.
 * @param {module:QuizBulkMoves~BulkSelection} selection - Source and destination for this move.
 * @returns {string[]} Display names that would change buckets.
 */
export function typesToMove(board, { source, destination, multiplier }) {
    const target = board[destination]?.[multiplier];
    if (!Array.isArray(target)) return [];
    const candidates = source === 'all' ? availableTypes : Object.values(board[source] ?? {}).flat();
    return candidates.filter(type => !target.includes(type));
}

/**
 * Move all qualifying types at once, retaining canonical type order in the destination.
 * @param {module:DamageRelations-Reducers~responseState} board - Current answer buckets.
 * @param {module:QuizBulkMoves~BulkSelection} selection - Source and destination for this move.
 * @returns {module:DamageRelations-Reducers~responseState} Updated board, or the original reference if nothing moves.
 */
export function bulkMove(board, selection) {
    const moving = new Set(typesToMove(board, selection));
    if (!moving.size) return board;
    const next = { ...board };
    for (const [zone, buckets] of Object.entries(board)) {
        next[zone] = { ...buckets };
        for (const [multiplier, types] of Object.entries(buckets)) {
            if (zone === selection.destination && multiplier === selection.multiplier) {
                next[zone][multiplier] = availableTypes.filter(type => moving.has(type) || types.includes(type));
            } else if (types.some(type => moving.has(type))) {
                next[zone][multiplier] = types.filter(type => !moving.has(type));
            }
        }
    }
    return next;
}
