/** @file Provides optional hints and checks the current round without clearing the board. */
import { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { gradeRound } from '../logic/grade-round.js';

import BulkActions from './BulkActions.jsx';

/**
 * Provides bulk edits, zone hints, repeatable scoring, and confirmation before revealing the key.
 * @memberof module:DamageRelations-Quiz
 * @function QuizReview
 * @param {Object} props - Round data and callbacks.
 * @param {string[]} props.defenderTypes - One or two defending type names.
 * @param {module:DamageRelations-Reducers~responseState} props.board - Live answer board, including unplaced types.
 * @param {function(Object): void} props.dispatch - Apply a bulk edit to the board.
 * @param {function(): void} props.onReveal - End the round after confirmation and show the original score.
 * @returns {React.ReactElement} The rendered quiz interface.
 */
export default function QuizReview({ defenderTypes, board, dispatch, onReveal }) {
    const [view, setView] = useState(null);
    const reviewing = view === 'hint' || view === 'score';
    const result = reviewing && gradeRound(defenderTypes, board);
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
            <Modal show={view === 'give-up'} onHide={() => setView(null)} centered aria-labelledby="give-up-title">
                <Modal.Header closeButton>
                    <Modal.Title id="give-up-title">Give up this round?</Modal.Title>
                </Modal.Header>
                <Modal.Body>Revealing the answers ends this round. Your score will reflect the types you’ve placed so far.</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setView(null)}>Keep playing</Button>
                    <Button variant="primary" onClick={onReveal}>Reveal answers</Button>
                </Modal.Footer>
            </Modal>
            <Modal show={reviewing} onHide={() => setView(null)} centered scrollable aria-labelledby="review-title">
                {result && <>
                    <Modal.Header closeButton>
                        <Modal.Title id="review-title">{hint ? 'Zone hints' : 'Quiz results'}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        {hint ? (
                            <dl className="mb-0">
                                {result.zones.map(zone => (
                                    <div key={zone.name}>
                                        <dt>{zone.name.replaceAll('-', ' ')} · {zone.expected} expected</dt>
                                        <dd>{zone.misplaced.length} misplaced · {zone.wrongMultiplier.length} with the wrong multiplier</dd>
                                    </div>
                                ))}
                            </dl>
                        ) : (
                            <>
                                <h3>{result.correct} of {result.total} correct</h3>
                                {result.correct === result.total && <p>Perfect round! Every type is in the right zone with the right multiplier.</p>}
                                {result.remaining > 0 && <p>Still to place: {result.remaining}.</p>}
                                {result.zones.map(zone => (
                                    <div key={zone.name}>
                                        {zone.misplaced.length > 0 && <p>Move out of {zone.name}: {zone.misplaced.join(', ')}.</p>}
                                        {zone.wrongMultiplier.length > 0 && <p>Check the multiplier in {zone.name}: {zone.wrongMultiplier.join(', ')}.</p>}
                                    </div>
                                ))}
                            </>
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
