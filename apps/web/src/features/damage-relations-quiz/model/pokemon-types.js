/** @file Type labels and random selection for the damage relations quiz. */

/**
 * @private
 * @function capitalizeFirstLetter
 * @param {string} string - The string to capitalize.
 * @returns {string} The string with the first letter capitalized.
 */
export const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
}
/**
 * An array of Pokémon types
 *
 * @type {string[]}
 */
export const availableTypes = [
    'normal', 'fighting', 'flying', 'poison', 'ground', 'rock', 'bug', 'ghost',
    'steel', 'fire', 'water', 'grass', 'electric', 'psychic', 'ice', 'dragon',
    'dark', 'fairy'
].map(type => capitalizeFirstLetter(type));

/**
 * Returns a random single Pokémon type
 *
 * @function getRandomSingleType
 * @returns {string} A random Pokémon type
 */
export const getRandomSingleType = () => {
    const randomIndex = Math.floor(Math.random() * availableTypes.length);
    return availableTypes[randomIndex];
}

/**
 * Returns two distinct random Pokémon types
 *
 * @function getRandomDualType
 * @returns {string[]} An array containing two distinct Pokémon types
 */
export const getRandomDualType = () => {
    const randomIndex1 = Math.floor(Math.random() * availableTypes.length);
    const newAvailableTypes = availableTypes.filter((_, index) => index !== randomIndex1);
    const randomIndex2 = Math.floor(Math.random() * newAvailableTypes.length);
    return [availableTypes[randomIndex1], newAvailableTypes[randomIndex2]];
}
