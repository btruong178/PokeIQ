/**
 * @file Default values used in the quiz
 */
import { availableTypes } from "./quiz-data.js";

/**
 * Initial board state with all types unassigned.
 * @memberof module:Quiz
 * @type {module:QuizReducers~responseState}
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
 * @memberof module:Quiz
 * @type {module:QuizLogic~EmptyPokemon}
 */
const defaultPokemon = {
    id: null,
    name: "",
    type: [],
    dmg_data: {}
};

export { defaultResponseState, defaultPokemon };