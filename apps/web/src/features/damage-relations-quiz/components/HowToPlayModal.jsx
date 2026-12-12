/**
 * @file Explains quiz controls and when progress resets.
 * @module QuizInstructions
 */
import Modal from 'react-bootstrap/Modal';

/**
 * Shows drag-and-drop and touch instructions in a dismissible overlay.
 * @param {Object} props - Modal settings.
 * @param {function(): void} props.onClose - Dismisses the overlay.
 * @returns {React.ReactElement} The instructions overlay.
 */
const HowToPlayModal = ({ onClose }) => (
    <Modal show onHide={onClose} centered scrollable aria-labelledby="instructions-title">
        <Modal.Header closeButton>
            <Modal.Title id="instructions-title">How to Play</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <p>Your selection is the defender. Place each attacking type in the zone that matches the damage it deals. For example, Water deals 2× damage to a pure Fire defender, so it belongs in Weak-To.</p>
            <ul>
                <li>On a wide screen, drag a type into a zone. On a small screen, use the zone’s <strong>Choose a type</strong> picker.</li>
                <li>For a dual-type defender, select the multiplier on a placed type to switch between 2× and 4×, or ½× and ¼×.</li>
                <li>To undo a placement, click the type on desktop or choose it under <strong>Remove from zone</strong> in the mobile picker.</li>
                <li>Use <strong>Bulk actions</strong> to move several types together. Choose Unselected as the destination to clear a zone or the entire board.</li>
                <li>Choose <strong>Hint</strong> for counts in each zone. Choose <strong>Submit answers</strong> to check your placements and multipliers. You can revise your answers and submit again.</li>
                <li><strong>Give up</strong> ends the round and reveals every matchup.</li>
            </ul>
            <p>Randomize Again, Re-select, and refreshing the page all clear the board.</p>
            <small>Pokémon data from <a href="https://pokeapi.co/">PokéAPI</a>.</small>
        </Modal.Body>
    </Modal>
);

export default HowToPlayModal;