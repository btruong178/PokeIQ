/**
 * @file Looks up quiz rounds in the bundled PokéAPI snapshot.
 * @module QuizLogic
 */
/**
 * @typedef {Object} TypeItem - A type in the bundled chart
 * @property {module:QuizLogic~TypeMatchups} damage_relations - The type matchups data
 * @property {string} name - The name of the type
 * @property {number} id - The ID of the type
 */
/**
 * @typedef {Object} DualTypeItem - The item for dual types
 * @property {module:QuizLogic~TypeItem} type1 - First type's data.
 * @property {module:QuizLogic~TypeItem} type2 - Second type's data.
 */
/**
 * @typedef {Object} TypeMatchups - The type matchups for a Pokémon type
 * @property {module:QuizLogic~TypeReference[]} double_damage_from - Types that deal double damage to this type
 * @property {module:QuizLogic~TypeReference[]} double_damage_to - Types that this type deals double damage to
 * @property {module:QuizLogic~TypeReference[]} half_damage_from - Types that deal half damage to this type
 * @property {module:QuizLogic~TypeReference[]} half_damage_to - Types that this type deals half damage to
 * @property {module:QuizLogic~TypeReference[]} no_damage_from - Types that deal no damage to this type
 * @property {module:QuizLogic~TypeReference[]} no_damage_to - Types that this type deals no damage to
 */
/**
 * @typedef {Object} TypeReference - Name reference for a Pokémon type in each damage relation category
 * @property {string} name - The name of the type
 */
/**
 * A Pokémon as used by the quiz UI.
 * @typedef {Object} Pokemon - The Pokémon object
 * @property {number} id - The Pokémon's ID
 * @property {string} name - The Pokémon's name
 * @property {string[]} type - The Pokémon's type(s)
 */

/**
 * Initial Pokémon state before the quiz loads a random Pokémon.
 * @typedef {Object} EmptyPokemon
 * @property {null} id - No selected Pokémon ID.
 * @property {string} name - Empty display name.
 * @property {string[]} type - Empty list of types.
 */

/** @typedef {module:QuizLogic~Pokemon|module:QuizLogic~EmptyPokemon} QuizPokemon */

import roster from "../data/pokemon.json";
import chart from "../data/types.json";

/**
 * Format a type or roster identifier for display.
 * @param {string} name - Name from the bundled dataset.
 * @returns {string} Name with its first letter capitalized.
 */
const capitalizeFirstLetter = name => name.charAt(0).toUpperCase() + name.slice(1);
/**
 * All selectable attacking types in board order.
 * @type {string[]}
 */
export const availableTypes = Object.keys(chart).map(capitalizeFirstLetter);

/**
 * Picks a random item.
 * @template T
 * @param {T[]} items - Non-empty list to choose from.
 * @returns {T} One randomly selected item.
 */
function pick(items) {
    return items[Math.floor(Math.random() * items.length)];
}

/**
 * @returns {string} One randomly selected display name from the chart.
 */
export const getRandomSingleType = () => pick(availableTypes);

/**
 * @returns {string[]} Two distinct random type names in selection order.
 */
export function getRandomDualType() {
    const first = getRandomSingleType();
    return [first, pick(availableTypes.filter(type => type !== first))];
}

/**
 * Look up one type in the local chart, ignoring letter case.
 * @param {string} name - Type name from the form or roster.
 * @returns {module:QuizLogic~TypeItem} Matching type with incoming and outgoing relations.
 * @throws {Error} For an empty or unknown name.
 */
export function getType(name) {
    if (!name) throw new Error("Missing type");
    const key = name.toLowerCase();
    if (!Object.hasOwn(chart, key)) throw new Error("Unknown type");
    return chart[key];
}

/**
 * Resolve the two distinct defending types in the supplied order.
 * @param {string} first - First defending type.
 * @param {string} second - Second defending type.
 * @returns {module:QuizLogic~DualTypeItem} Both chart records.
 * @throws {Error} For missing, unknown, or duplicate types.
 */
export function getDualType(first, second) {
    if (!first || !second) throw new Error("Missing type(s)");
    const type1 = getType(first);
    const type2 = getType(second);
    if (type1 === type2) throw new Error("Cannot have the same type twice");
    return { type1, type2 };
}

/** @returns {module:QuizLogic~Pokemon} A round selected from the full roster. */
export function getRandomPokemon() {
    return toQuizPokemon(pick(roster));
}

/**
 * Convert a bundled roster entry into a defender with display names and ordered types.
 * @param {{id: number, name: string, types: string[]}} entry - Raw roster record.
 * @returns {module:QuizLogic~Pokemon} Defender for the quiz or a preview.
 */
export function toQuizPokemon({ id, name, types }) {
    return {
        id,
        name: capitalizeFirstLetter(name),
        type: types.map(capitalizeFirstLetter),
    };
}

/**
 * Resolve the current defender for the header, review and answer key.
 * @param {Object} selection - Quiz mode, selected types and Pokémon.
 * @returns {string[]} One or two defending type names in selection order.
 */
export function getDefenderTypes({ TypeMode, selectedSingleType, selectedDualType1, selectedDualType2, pokemon }) {
    if (TypeMode === 'Pokemon') return pokemon.type;
    if (TypeMode === 'Dual') return [selectedDualType1, selectedDualType2];
    return [selectedSingleType];
}
