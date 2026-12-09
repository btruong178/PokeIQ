/**
 * @file Default values used in the Damage Relations Quiz
 */
import { availableTypes } from "./pokemon-types.js";

/**
 * Initial board state with all types unassigned.
 * @memberof module:DamageRelations-Quiz
 * @type {module:DamageRelations-Reducers~responseState}
 */
const defaultResponseState = {
    "unSelected": {
        "N/A": availableTypes
    },
    "Immune-To": {
        "x0": [],
    },
    "Resistant-To": {
        "x0.5": [],
        "x0.25": []
    },
    "Normally-Damaged": {
        "x1": [],
    },
    "Weak-To": {
        "x2": [],
        "x4": []
    }
};
/**
 * Placeholder used before a random Pokémon is selected.
 * @memberof module:DamageRelations-Quiz
 * @type {module:DamageRelations-Logic~EmptyPokemon}
 */
const defaultPokemon = {
    id: null,
    name: "",
    type: [],
    dmg_data: {}
};

export { defaultResponseState, defaultPokemon };