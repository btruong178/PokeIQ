/**
 * @file ErrorModal component for PokeIQ
 */
import 'shared/ui/quiz-dialog.css';
import { Button, Modal } from 'react-bootstrap';

/**
 * @description
 * Component to display an error message in a user friendly interface.
 * @param {Object} props - Modal options.
 * @param {string} props.message - Error message shown in the modal.
 * @param {function(): void} props.onClose - Dismisses the modal.
 * @returns {React.ReactElement} The ErrorModal component
 */
const ErrorModal = ({ message, onClose }) => {
    return (
        <Modal className="quiz-dialog quiz-warning" show centered scrollable onHide={onClose}
            aria-labelledby="validation-title" aria-describedby="validation-message">
            <Modal.Header closeButton>
                <Modal.Title id="validation-title">Check your selection</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p id="validation-message" className="quiz-note mb-0">{message}</p>
            </Modal.Body>
            <Modal.Footer>
                <Button onClick={onClose}>Close</Button>
            </Modal.Footer>
        </Modal>
    );
};

export default ErrorModal;
