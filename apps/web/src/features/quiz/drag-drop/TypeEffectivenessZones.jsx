/**
 * @file Module for React-DND components used in the quiz
 * TypeEffectivenessZones and UnSelectedButtons are the main components as they compile all other components in this module
 * @module QuizDragDrop
 */
import DropZone from "./DropZone.jsx";
/**
 * @memberof module:QuizDragDrop
 * @description
 * TypeEffectivenessZones is a React component that renders a collection of DropZone components for each type effectiveness category.
 * It maps over the entries of the AnswerObject (excluding "unSelected") and generates a DropZone for each effectiveness category.
 * @param {Object} props - The component's properties
 * @param {module:QuizReducers~responseState} props.AnswerObject - Current answer board.
 * @param {function(Object): void} props.dispatchAnswerObject - Sends an update to the answer reducer.
 * @param {module:QuizLogic~QuizPokemon} props.pokemon - Selected Pokémon or initial placeholder.
 * @param {string} props.TypeMode - The current type mode
 * @returns {React.ReactElement} A collection of DropZone components for each type effectiveness zone
 */
const TypeEffectivenessZones = ({
    AnswerObject,
    dispatchAnswerObject,
    pokemon,
    TypeMode
}) => {
    const entries = Object.entries(AnswerObject).filter(([e]) => e !== "unSelected");

    return (
        <>
            {entries.map(([effectiveness, multObj]) => {
                const firstMultiplier = Object.keys(multObj)[0];
                return (
                    <DropZone
                        key={effectiveness}
                        type_effectiveness={effectiveness}
                        type_multiplier={firstMultiplier}
                        AnswerObject={AnswerObject}
                        dispatchAnswerObject={dispatchAnswerObject}
                        pokemon={pokemon}
                        TypeMode={TypeMode}
                    />
                );
            })}
        </>
    );
};

export default TypeEffectivenessZones;