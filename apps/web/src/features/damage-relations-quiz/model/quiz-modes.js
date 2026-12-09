/**
 * @file Loads a damage relations round according to the selected quiz mode.
 * @module QuizModes
 */
import { fetchPokemon, fetchType } from '../api/quiz-api.js';
import { capitalizeFirstLetter, getRandomDualType, getRandomSingleType } from './pokemon-types.js';

async function loadSingleRelation(name) {
    if (!name) throw new Error('Missing type');
    return fetchType(name);
}

async function loadDualRelations(first, second) {
    if (!first || !second) throw new Error('Missing type(s)');
    if (first === second) throw new Error('Cannot have the same type twice');

    const type1 = await fetchType(first);
    const type2 = await fetchType(second);
    return { type1, type2 };
}

async function singleTypeRound({ random, selectedSingleType }) {
    const name = random ? getRandomSingleType() : selectedSingleType;
    const type = await loadSingleRelation(name);
    return { types: [random ? capitalizeFirstLetter(type.name) : name] };
}

async function dualTypeRound({ random, selectedDualType1, selectedDualType2 }) {
    const types = random ? getRandomDualType() : [selectedDualType1, selectedDualType2];
    const { type1, type2 } = await loadDualRelations(...types);
    return { types: random ? [type1, type2].map(type => capitalizeFirstLetter(type.name)) : types };
}

async function pokemonRound({ random }) {
    if (!random) throw new Error('Random Pokémon only when ‘Random’ is selected.');

    const { id, name, type } = await fetchPokemon();
    const types = type.includes('/') ? type.split('/').map(value => value.trim()) : [type];
    const damage = types.length > 1 ? await loadDualRelations(...types) : { type1: await loadSingleRelation(types[0]) };
    return { types, pokemon: { id, name, type: types, dmg_data: damage } };
}

const modes = { Single: singleTypeRound, Dual: dualTypeRound, Pokemon: pokemonRound };

/**
 * @typedef {Object} QuizRound
 * @property {string[]} types - Ordered display labels.
 * @property {module:DamageRelations-Logic~Pokemon} [pokemon] - Populated in Pokémon mode.
 */

/**
 * Validates the selection and loads the types or Pokémon displayed on the board.
 * @param {'Single'|'Dual'|'Pokemon'} mode - Mode selected in the form.
 * @param {Object} selection - Form values.
 * @param {boolean} selection.random - Whether to choose types at random.
 * @param {string} [selection.selectedSingleType] - Manual single type.
 * @param {string} [selection.selectedDualType1] - First manual dual type.
 * @param {string} [selection.selectedDualType2] - Second manual dual type.
 * @returns {Promise<module:QuizModes~QuizRound>} The loaded round.
 */
export function loadQuizRound(mode, selection) {
    return modes[mode](selection);
}
