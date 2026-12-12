/**
 * @file ErrorModal component for PokeIQ
 */
import 'shared/ui/error-modal/ErrorModal.css';

/**
 * @memberof module:Backend-Utils
 * @description
 * Component to display an error message in a user friendly interface.
 * @param {Object} props - Modal options.
 * @param {string} props.message - Error message shown in the modal.
 * @param {function(): void} props.onClose - Dismisses the modal.
 * @returns {React.ReactElement} The ErrorModal component
 */
const ErrorModal = ({ message, onClose }) => {
    return (
        <div className="error-modal-overlay">
            <div className="error-modal-content">
                <p>{message}</p>
                <button onClick={onClose}>Close</button>
            </div>
        </div>
    );
};

export default ErrorModal;