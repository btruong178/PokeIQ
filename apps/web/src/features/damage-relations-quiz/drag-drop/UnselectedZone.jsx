
/**
 * @file UnSelectedButtons component for the Damage Relations Quiz.
 */
import DropZone from "./DropZone.jsx";
/**
 * @memberof module:DamageRelations-ReactDND
 * @description
 * UnSelectedButtons is a React component that renders the dropzone for types not placed into a damage category yet.
 * @param {Object} props - The component's properties
 * @param {module:DamageRelations-Reducers~responseState} props.AnswerObject - Current answer board.
 * @param {function(Object): void} props.dispatchAnswerObject - Sends an update to the answer reducer.
 * @param {module:DamageRelations-Logic~QuizPokemon} props.pokemon - Selected Pokémon or initial placeholder.
 * @param {string} props.TypeMode - The current type mode
 * @returns {React.ReactElement} The UnSelectedButtons component, which is a DropZone for unselected types
 */
const UnSelectedButtons = ({
    AnswerObject,
    dispatchAnswerObject,
    pokemon,
    TypeMode
}) => (
    <DropZone
        type_effectiveness="unSelected"
        type_multiplier="N/A"
        AnswerObject={AnswerObject}
        dispatchAnswerObject={dispatchAnswerObject}
        pokemon={pokemon}
        TypeMode={TypeMode}
    />
);

export default UnSelectedButtons;