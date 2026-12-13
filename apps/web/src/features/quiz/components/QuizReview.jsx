/** @file Provides optional hints and checks the current round without clearing the board. */
import 'shared/ui/quiz-dialog.css';
import { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { availableTypes } from '../logic/quiz-data.js';
import { gradeRound } from '../logic/grade-round.js';

import './QuizReview.css';
import BulkActions from './BulkActions.jsx';

/**
 * Provides bulk edits, zone hints, repeatable scoring, and confirmation before revealing the key.
 * @memberof module:Quiz
 * @function QuizReview
 * @param {Object} props - Round data and callbacks.
 * @param {string[]} props.defenderTypes - One or two defending type names.
 * @param {module:QuizReducers~responseState} props.board - Live answer board, including unplaced types.
 * @param {function(Object): void} props.dispatch - Apply a bulk edit to the board.
 * @param {function(): void} props.onReveal - End the round after confirmation and show the original score.
 * @returns {React.ReactElement} The rendered quiz interface.
 */
export default function QuizReview({ defenderTypes, board, dispatch, onReveal }) {
    const [view, setView] = useState(null);
    const reviewing = view === 'hint' || view === 'score';
    const result = reviewing && gradeRound(defenderTypes, board);
    const feedback = view === 'score' ? groupFeedback(result, board) : [];
    const hint = view === 'hint';

    return (
        <>
            <div className="quiz-review-actions">
                <Button variant="secondary" onClick={() => setView('bulk')}>Bulk actions</Button>
                <Button variant="hint" onClick={() => setView('hint')}>Hint</Button>
                <Button variant="primary" onClick={() => setView('score')}>Submit answers</Button>
                <Button variant="give-up" onClick={() => setView('give-up')}>Give up</Button>
            </div>
            {view === 'bulk' && (
                <BulkActions board={board} dual={defenderTypes.length === 2} dispatch={dispatch} onClose={() => setView(null)} />
            )}
            <Modal className="quiz-dialog quiz-warning" scrollable show={view === 'give-up'} onHide={() => setView(null)} centered aria-labelledby="give-up-title">
                <Modal.Header closeButton>
                    <Modal.Title id="give-up-title">Give up this round?</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p className="quiz-note">You’ve placed <strong>{availableTypes.length - board.unSelected['N/A'].length} of {availableTypes.length} types</strong>.</p>
                    <dl className="quiz-details">
                        <div><dt>Keep playing</dt><dd>Return to the board with all your moves intact. Try a hint if you’re stuck!</dd></div>
                        <div><dt>Reveal answers</dt><dd>End this round and explore every matchup. You can always play again!</dd></div>
                    </dl>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setView(null)}>Keep playing</Button>
                    <Button variant="primary" onClick={onReveal}>Reveal answers</Button>
                </Modal.Footer>
            </Modal>
            <Modal className={hint ? 'quiz-dialog quiz-hint' : 'quiz-dialog'} show={reviewing} onHide={() => setView(null)} centered scrollable aria-labelledby="review-title">
                {result && <>
                    <Modal.Header closeButton>
                        <Modal.Title id="review-title">{hint ? 'Zone hints' : 'Quiz results'}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        {hint ? (
                            <>
                                <p>Compare your board with the expected counts. A wrong multiplier means the type is in the right zone!</p>
                                <table className="quiz-hints">
                                    <caption className="visually-hidden">Expected types and placement errors by zone</caption>
                                    <thead>
                                        <tr>
                                            <th scope="col">Zone</th>
                                            <th scope="col">Expected</th>
                                            <th scope="col">Wrong zone</th>
                                            <th scope="col">Wrong multiplier</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {result.zones.map(zone => (
                                            <tr key={zone.name}>
                                                <th scope="row">{zone.name.replaceAll('-', ' ')}</th>
                                                <td><span>{zone.expected}</span></td>
                                                <td><span className={zone.misplaced.length ? 'hint-error' : ''}>{zone.misplaced.length}</span></td>
                                                <td><span className={zone.wrongMultiplier.length ? 'hint-factor' : ''}>{zone.wrongMultiplier.length}</span></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <p className="quiz-note mb-0"><strong>Still to place</strong> · {result.remaining} of {result.total} types</p>
                            </>
                        ) : (
                            <div className="round-results">
                                <h3>{result.correct} of {result.total} correct</h3>
                                <div className="result-breakdown">
                                    {feedback.map(({ status, label, types }) => (
                                        <span key={status} className={status}>
                                            <strong>{types.length}</strong> {label}
                                        </span>
                                    ))}
                                </div>
                                {result.correct === result.total && <p className="result-hit">Perfect round! You nailed every matchup!</p>}
                                {feedback.filter(group => group.types.length > 0).map(group => (
                                    <section key={group.status} className={group.status}>
                                        <h4><span aria-hidden="true">{group.icon}</span> {group.heading}</h4>
                                        {group.rows.map(({ label, types }) => (
                                            <div className="result-row" key={label}>
                                                <strong>{label}</strong>
                                                <ul aria-label={label}>
                                                    {types.map(type => <li key={type}>{type}</li>)}
                                                </ul>
                                            </div>
                                        ))}
                                    </section>
                                ))}
                            </div>
                        )}
                    </Modal.Body>
                    <Modal.Footer>
                        <Button onClick={() => setView(null)}>Back to board</Button>
                    </Modal.Footer>
                </>}
            </Modal>
        </>
    );
}

/**
 * Group submitted attacks by feedback without revealing the correct destinations.
 * @memberof module:Quiz
 * @param {module:QuizGrading~RoundGrade} result - Score and zone errors.
 * @param {module:QuizReducers~responseState} board - Current placements.
 * @returns {Object[]} Status summaries and nonempty rows for the score dialog.
 */
function groupFeedback(result, board) {
    const groups = [
        { status: 'result-hit', icon: '✓', label: 'Correct', heading: 'Correct placements', rows: [] },
        { status: 'result-miss', icon: '✕', label: 'Incorrect', heading: 'Try again', rows: [] },
        { status: 'result-open', icon: '…', label: 'Unplaced', heading: 'Still to place', rows: [] },
    ];
    const [hits, misses, open] = groups;
    for (const zone of result.zones) {
        const label = zone.name.replaceAll('-', ' ');
        const correct = Object.entries(board[zone.name]).flatMap(([factor, types]) =>
            types.filter(type => result.key[type] === factor));
        if (correct.length) hits.rows.push({ label, types: correct });
        if (zone.misplaced.length) misses.rows.push({ label: `Move out of ${label}`, types: zone.misplaced });
        if (zone.wrongMultiplier.length) misses.rows.push({ label: `Check multiplier in ${label}`, types: zone.wrongMultiplier });
    }
    if (result.remaining) open.rows.push({ label: 'Unselected', types: board.unSelected['N/A'] });
    return groups.map(group => ({ ...group, types: group.rows.flatMap(row => row.types) }));
}
