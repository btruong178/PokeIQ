/** @file Shows the completed round's defensive matchups and the player's original answers. */
import { useEffect, useRef } from 'react';
import { styleLookup } from '../drag-drop/type-styles.js';
import './AnswerKey.css';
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
 * Shows placement counts and all defensive matchups, including the original multiplier on incorrect placements.
 * @memberof module:Quiz
 * @function AnswerKey
 * @param {Object} props - Round data and callbacks.
 * @param {module:QuizReducers~responseState} props.board - Final board at the moment the player gave up.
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

    return (
        <section className="answer-key">
            <header>
                <h1 ref={heading} tabIndex={-1}><span aria-hidden="true">✦</span> Answer key</h1>
                <div className="key-defender">
                    <strong>{pokemonName || 'Defender'}</strong>
                    {defenderTypes.map(type => <span key={type} className={styleLookup[type]}>{type}</span>)}
                </div>
                <div className="key-summary">
                    <span className="key-hit"><b>{correct} of {total}</b> correct</span>
                    <span className="key-miss"><b>{total - remaining - correct}</b> incorrect</span>
                    <span className="key-open"><b>{remaining}</b> unplaced</span>
                </div>
                <p>{correct === total ? 'Perfect round! You got every matchup right!' :
                    'Each type is shown at its correct multiplier. Compare your picks below!'}</p>
            </header>
            <dl>
                {zones.map(({ name }) => (
                    <div key={name} data-zone={name} className="answer-key-zone">
                        <dt>{name.replaceAll('-', ' ')}</dt>
                        {Object.keys(board[name]).filter(multiplier =>
                            defenderTypes.length === 2 || !['x0.25', 'x4'].includes(multiplier)
                        ).map(multiplier => {
                            const attackers = Object.keys(key).filter(type => key[type] === multiplier);
                            return (
                                <dd key={multiplier}>
                                    <strong>{displayMultiplier(multiplier)}</strong>
                                    {attackers.length === 0 ? <em>None</em> : (
                                        <ul aria-label={displayMultiplier(multiplier)}>
                                            {attackers.map(type => {
                                                const choice = submitted[type];
                                                return (
                                                    <li key={type}>
                                                        <span className={styleLookup[type]}>{type}</span>
                                                        {!choice ? <small className="key-open">Unplaced</small> :
                                                            choice === multiplier ? <small className="key-hit">✓ Correct</small> :
                                                                <small className="key-miss">You chose {displayMultiplier(choice)}</small>}
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    )}
                                </dd>
                            );
                        })}
                    </div>
                ))}
            </dl>
            <Button onClick={onNewRound}>Set up another round</Button>
        </section>
    );
}
