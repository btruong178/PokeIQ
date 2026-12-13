/**
 * @file Explains quiz controls and when progress resets.
 * @module QuizInstructions
 */
import 'shared/ui/quiz-dialog.css';
import { Button, Modal } from 'react-bootstrap';

/**
 * Shows drag-and-drop and touch instructions in a dismissible overlay.
 * @param {Object} props - Modal settings.
 * @param {function(): void} props.onClose - Dismisses the overlay.
 * @returns {React.ReactElement} The instructions overlay.
 */
const HowToPlayModal = ({ onClose }) => (
    <Modal className="quiz-dialog quiz-guide" show onHide={onClose} centered scrollable aria-labelledby="instructions-title">
        <Modal.Header closeButton>
            <Modal.Title id="instructions-title">How to Play</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <p>Your pick is the defender. Sort all 18 attacking types by the damage they deal!</p>
            <p className="quiz-note">Water vs. pure Fire <strong>→ 2× damage → Weak To</strong></p>
            <dl className="quiz-details">
                <div>
                    <dt>Place a type</dt>
                    <dd>Drag it into a zone on desktop. On mobile, use <strong>Choose a type</strong> in that zone.</dd>
                </div>
                <div>
                    <dt>Adjust damage</dt>
                    <dd>For dual defenders, tap a multiplier to switch between <strong>2× and 4×</strong> or <strong>½× and ¼×</strong>.</dd>
                </div>
                <div>
                    <dt>Undo a move</dt>
                    <dd>Click a placed type on desktop, or pick it under <strong>Remove from zone</strong> on mobile.</dd>
                </div>
                <div>
                    <dt>Bulk actions</dt>
                    <dd>Move several types together. Send a zone or the entire board to <strong>Unselected</strong> to clear it.</dd>
                </div>
                <div>
                    <dt>Hint</dt>
                    <dd>See how many types belong in each zone without revealing the answers.</dd>
                </div>
                <div>
                    <dt>Submit answers</dt>
                    <dd>Check your placements and multipliers. Make changes and try again as often as you like!</dd>
                </div>
                <div>
                    <dt>Give up</dt>
                    <dd>End the round and reveal the answer key.</dd>
                </div>
            </dl>
            <p className="quiz-note quiz-warning"><strong>Board reset</strong> Randomize Again, Re-select, and refreshing the page clear all placements.</p>
            <small>Pokémon data from <a href="https://pokeapi.co/">PokéAPI</a>.</small>
        </Modal.Body>
        <Modal.Footer>
            <Button onClick={onClose}>Got it!</Button>
        </Modal.Footer>
    </Modal>
);

export default HowToPlayModal;
