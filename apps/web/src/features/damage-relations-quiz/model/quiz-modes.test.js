import { beforeEach, expect, it, vi } from 'vitest';
import { fetchPokemon, fetchType } from '../api/quiz-api.js';
import { loadQuizRound } from './quiz-modes.js';

vi.mock('../api/quiz-api.js', () => ({ fetchType: vi.fn(), fetchPokemon: vi.fn() }));

beforeEach(() => {
    vi.resetAllMocks();
    fetchType.mockImplementation(async name => ({ name: name.toLowerCase() }));
});

it.each([
    ['Single', { selectedSingleType: 'Fire' }, ['Fire']],
    ['Dual', { selectedDualType1: 'Water', selectedDualType2: 'Flying' }, ['Water', 'Flying']],
])('keeps the selected types and lookup order in %s mode', async (mode, selection, types) => {
    const round = await loadQuizRound(mode, { random: false, ...selection });
    expect(round.types).toEqual(types);
    expect(fetchType.mock.calls).toEqual(types.map(type => [type]));
});

it.each([['Single', 1], ['Dual', 2]])('loads distinct random type labels in %s mode', async (mode, count) => {
    const round = await loadQuizRound(mode, { random: true });
    expect(new Set(round.types).size).toBe(count);
    expect(fetchType.mock.calls).toEqual(round.types.map(type => [type]));
});

it.each([
    ['Single', { selectedSingleType: '' }, 'Missing type'],
    ['Dual', { selectedDualType1: 'Water', selectedDualType2: '' }, 'Missing type(s)'],
    ['Dual', { selectedDualType1: 'Water', selectedDualType2: 'Water' }, 'Cannot have the same type twice'],
    ['Pokemon', {}, 'Random Pokémon only when ‘Random’ is selected.'],
])('rejects invalid %s selections before fetching', async (mode, selection, message) => {
    await expect(loadQuizRound(mode, { random: false, ...selection })).rejects.toThrow(message);
    expect(fetchType).not.toHaveBeenCalled();
    expect(fetchPokemon).not.toHaveBeenCalled();
});

it.each([
    ['Pikachu', 'Electric', ['Electric'], { type1: { name: 'electric' } }],
    ['Charizard', 'Fire/Flying', ['Fire', 'Flying'], { type1: { name: 'fire' }, type2: { name: 'flying' } }],
])('keeps the ordered damage records for %s', async (name, type, types, damage) => {
    fetchPokemon.mockResolvedValue({ id: 42, name, type });
    const round = await loadQuizRound('Pokemon', { random: true });
    expect(round.pokemon).toEqual({ id: 42, name, type: types, dmg_data: damage });
});
