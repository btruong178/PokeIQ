/**
 * @file Modal component for unselected types
 * Used only for mobile users as the drag and drop functionality is replaced with tap to select for them.
 */
import './UnselectedModal.css';
/**
 * Shows instructions for assigning the remaining types by tapping.
 * @memberof module:DamageRelations-ReactDND
 * @param {Object} props - Modal options.
 * @param {Function} [props.OnClose] - Accepted by the component but not used.
 * @returns {React.ReactElement} The unselected-types instructions.
 */
const UnSelectedModal = ({ OnClose }) => (
    <div className="unselected-modal">
        <h2>Unselected Types</h2>
        <p>Tap on a dropzone header to select a type for it.</p>
    </div>
);

export default UnSelectedModal;