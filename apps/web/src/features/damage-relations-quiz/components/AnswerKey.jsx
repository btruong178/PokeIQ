/** @file Shows the completed round's defensive matchups and the player's original answers. */
import { useEffect, useRef } from 'react';
import Button from 'react-bootstrap/Button';
import { gradeRound } from '../logic/grade-round.js';

/**
 * Formats a board multiplier for display.
 * @param {string} multiplier - Board multiplier such as x0.5.
 * @returns {string} The same value in display form, such as 0.5×.
 */
function displayMultiplier(multiplier) {
    return multiplier.slice(1) + '×';
}

/**
 * Shows the final score and all defensive matchups, including the original multiplier on incorrect placements.
 * @memberof module:DamageRelations-Quiz
 * @function AnswerKey
 * @param {Object} props - Round data and callbacks.
 * @param {module:DamageRelations-Reducers~responseState} props.board - Final board at the moment the player gave up.
 * @param {string[]} props.defenderTypes - One or two defending type names.
 * @param {string} [props.pokemonName] - Display name in Pokémon mode.
 * @param {function(): void} props.onNewRound - Reset answers and reopen setup.
 * @returns {React.ReactElement} The rendered quiz interface.
 */
export default function AnswerKey({ board, defenderTypes, pokemonName, onNewRound }) {
    const heading = useRef(null);
    useEffect(() => { heading.current.focus(); }, []);
    const { correct, total, key, remaining, zones } = gradeRound(defenderTypes, board);
    const submitted = {};
    for (const { name } of zones) {
        for (const [multiplier, types] of Object.entries(board[name])) {
            for (const type of types) submitted[type] = multiplier;
        }
    }
    const matchup = defenderTypes.join(' / ');

    return (
        <section className="answer-key">
            <h1 ref={heading} tabIndex={-1}>Answer key</h1>
            <p>{pokemonName ? `${pokemonName} (${matchup})` : matchup} · {correct} of {total} correct · {remaining} unplaced</p>
            <dl>
                {zones.map(({ name }) => (
                    <div key={name} className="answer-key-zone">
                        <dt>{name.replaceAll('-', ' ')}</dt>
                        <dd>
                            {Object.keys(board[name]).filter(multiplier =>
                                defenderTypes.length === 2 || !['x0.25', 'x4'].includes(multiplier)
                            ).map(multiplier => (
                                <div key={multiplier}>
                                    <strong>{displayMultiplier(multiplier)}</strong>{' '}
                                    {Object.keys(key).filter(type => key[type] === multiplier).map(type => {
                                        const choice = submitted[type];
                                        return choice && choice !== multiplier
                                            ? `${type} (you chose ${displayMultiplier(choice)})`
                                            : type;
                                    }).join(', ') || 'None'}
                                </div>
                            ))}
                        </dd>
                    </div>
                ))}
            </dl>
            <Button onClick={onNewRound}>Set up another round</Button>
        </section>
    );
}
