import { expect, test, vi } from 'vitest';
import roster from '../data/pokemon.json';
import { availableTypes, getDualType, getRandomPokemon, getType } from './quiz-data.js';

test('the roster covers every supported ID and resolves each ordered type', () => {
    expect(roster).toHaveLength(1025);
    expect(availableTypes).toHaveLength(18);
    roster.forEach(({ id, name, types }, index) => {
        expect(id).toBe(index + 1);
        expect(name).toBeTruthy();
        expect(types.length).toBeGreaterThanOrEqual(1);
        expect(types.length).toBeLessThanOrEqual(2);
        expect(new Set(types).size).toBe(types.length);
        types.forEach(type => expect(getType(type).name).toBe(type));
    });
});

test('a random Charizard round preserves display names, type order and matchups', () => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(5.5 / roster.length);
    try {
        const round = getRandomPokemon();
        expect(round).toMatchObject({ id: 6, name: 'Charizard', type: ['Fire', 'Flying'] });
        const [type1, type2] = round.type.map(getType);
        for (const type of [type1, type2]) {
            expect(type.damage_relations.double_damage_from).toContainEqual({ name: 'rock' });
        }
        expect(type2.damage_relations.no_damage_from).toContainEqual({ name: 'ground' });
    } finally {
        random.mockRestore();
    }
});

test('manual selection rejects empty and duplicate types', () => {
    expect(() => getType('')).toThrow('Missing type');
    expect(() => getDualType('Fire', '')).toThrow('Missing type(s)');
    expect(() => getDualType('Fire', 'fire')).toThrow('same type');
});
