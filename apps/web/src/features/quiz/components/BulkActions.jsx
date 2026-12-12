/** @file Preview and apply a move to a whole round or one zone. */
import 'shared/ui/quiz-dialog.css';
import '../quiz-select.css';
import { useState } from 'react';
import { Button, Form, Modal } from 'react-bootstrap';
import { typesToMove } from '../logic/bulk-move.js';

/**
 * Formats a board zone key as a readable label.
 * @param {string} zone - Zone key from the answer board.
 * @returns {string} Human-readable zone name.
 */
function zoneLabel(zone) {
    return zone === 'unSelected' ? 'Unselected' : zone.replaceAll('-', ' ');
}

/**
 * Previews how many types will move. Apply dispatches one batch edit and closes the dialog. Cancel only dismisses it.
 * @memberof module:Quiz
 * @function BulkActions
 * @param {Object} props - Round data and callbacks.
 * @param {module:QuizReducers~responseState} props.board - Current placements and available destinations.
 * @param {boolean} props.dual - Offer both multipliers for weakness and resistance when the defender has two types.
 * @param {function(Object): void} props.dispatch - Receives BULK_MOVE with the selected source and destination bucket.
 * @param {function(): void} props.onClose - Dismiss the dialog.
 * @returns {React.ReactElement} The rendered quiz interface.
 */
export default function BulkActions({ board, dual, dispatch, onClose }) {
    const [source, setSource] = useState('unSelected');
    const [destination, setDestination] = useState('Normally-Damaged');
    const [multiplier, setMultiplier] = useState('x1');
    const zones = Object.keys(board);
    const multipliers = Object.keys(board[destination]);
    const selection = { source, destination, multiplier };
    const count = typesToMove(board, selection).length;

    function changeDestination(event) {
        const zone = event.target.value;
        setDestination(zone);
        setMultiplier(Object.keys(board[zone])[0]);
    }

    function apply() {
        dispatch({ command: 'BULK_MOVE', payload: selection });
        onClose();
    }

    return (
        <Modal className="quiz-dialog quiz-bulk" show onHide={onClose} centered scrollable aria-labelledby="bulk-actions-title">
            <Modal.Header closeButton>
                <Modal.Title id="bulk-actions-title">Bulk actions</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form.Group controlId="bulk-source" className="quiz-field">
                    <Form.Label>Move types from</Form.Label>
                    <Form.Select className="quiz-select" value={source} onChange={event => setSource(event.target.value)}>
                        <option value="all">Entire quiz</option>
                        {zones.map(zone => <option key={zone} value={zone}>{zoneLabel(zone)}</option>)}
                    </Form.Select>
                </Form.Group>
                <Form.Group controlId="bulk-destination" className="quiz-field">
                    <Form.Label>Move to</Form.Label>
                    <Form.Select className="quiz-select" value={destination} onChange={changeDestination}>
                        {zones.map(zone => <option key={zone} value={zone}>{zoneLabel(zone)}</option>)}
                    </Form.Select>
                </Form.Group>
                {dual && multipliers.length > 1 && (
                    <Form.Group controlId="bulk-multiplier" className="quiz-field">
                        <Form.Label>Damage multiplier</Form.Label>
                        <Form.Select className="quiz-select" value={multiplier} onChange={event => setMultiplier(event.target.value)}>
                            {multipliers.map(value => <option key={value}>{value}</option>)}
                        </Form.Select>
                    </Form.Group>
                )}
                <p role="status" className="quiz-note mb-0">
                    {count > 0 ? (
                        <>
                            <strong>{count} {count === 1 ? 'type' : 'types'}</strong>
                            {' will move to '}<strong>{zoneLabel(destination)}</strong>
                            {destination !== 'unSelected' && ` · ${multiplier.slice(1)}×`}
                        </>
                    ) : 'No types to move.'}
                </p>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onClose}>Cancel</Button>
                <Button disabled={!count} onClick={apply}>Apply move</Button>
            </Modal.Footer>
        </Modal>
    );
}
