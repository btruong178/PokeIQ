/**
 * @file DraggableType component for the Damage Relations Quiz.
 */
import React, { useEffect } from 'react';
import { useDrag } from 'react-dnd';
import { getEmptyImage } from 'react-dnd-html5-backend';
import './DraggableType.css';
import { Button } from 'react-bootstrap';
import { styleLookup } from './type-styles.js';
import useIsMobile from 'shared/hooks/use-is-mobile.js';

/**
 * @memberof module:DamageRelations-ReactDND
 * @description
 * DraggableType is a React component that represents a draggable Pokémon type button within the DropZone components in the Damage Relations Quiz.
 * On desktop, dragging moves the type and clicking a placed chip returns it to Unselected.
 * On small screens the picker handles placement. The multiplier button still switches factors for dual-type defenders.
 * @param {Object} props - The component's properties
 * @param {string} props.type - The Pokémon type represented by this draggable button
 * @param {string} props.multiplier - The current damage multiplier for this type (e.g., "x2", "x0.5", "N/A")
 * @param {function(Object): void} props.dispatchAnswerObject - Sends an update to the answer reducer.
 * @param {string} props.TypeMode - The current type mode
 * @param {module:DamageRelations-Logic~QuizPokemon} props.pokemon - Selected Pokémon or initial placeholder.
 * @returns {React.ReactElement} The DraggableType component, which is a draggable button representing a Pokémon type
 */
const DraggableType = ({ type, multiplier, dispatchAnswerObject, TypeMode, pokemon }) => {
    // Determine if the current viewport is mobile using the custom useIsMobile hook
    const isMobile = useIsMobile();
    // Set up the drag source using react-dnd's useDrag hook
    const [collectObject, drag, preview] = useDrag({
        type: 'TYPE',
        item: { type },
        collect: (monitor) => ({
            isDragging: monitor.isDragging(),
        }),
    });

    // Set the drag preview to an empty image so that the default ghost is hidden.
    useEffect(() => {
        preview(getEmptyImage(), { captureDraggingState: true });
    }, [preview]);

    // Handle click event to send the type back to the unSelected zone
    const sendBacktoUnSelectedOnClick = () => {
        if (multiplier === "N/A") {
            console.log("Type is already in unSelected");
            return;
        }
        dispatchAnswerObject({
            command: 'MOVE_TYPE',
            payload: { typeToMove: type, effectiveness: "unSelected", multiplier: "N/A" }
        });
    }
    // Determine multiplier button style based on the current multiplier and type mode
    const getbuttonStyle = () => {
        if ((multiplier === "x1" || multiplier === "x0") || (TypeMode === "Single" || (TypeMode === "Pokemon" && pokemon.type.length === 1))) {
            return "multiplier-button-deactivated";
        } else if (multiplier === "x0.5" || multiplier === "x0.25" || multiplier === "x2" || multiplier === "x4") {
            return "multiplier-button";
        }
    }
    const buttonStyle = getbuttonStyle();

    return (
        <div
            ref={isMobile ? null : drag}
            className={[
                'draggable-type',
                styleLookup[type],
                multiplier === 'N/A' ? 'unselected' : '',
                collectObject.isDragging ? 'dragging' : ''
            ].join(' ')}
            onClick={isMobile ? undefined : sendBacktoUnSelectedOnClick}
        >
            {type}
            {multiplier !== "N/A" && (
                <Button
                    className={buttonStyle}
                    size="sm"
                    onClick={(e) => {
                        e.stopPropagation();
                        console.log("Clicked on multiplier:", multiplier);
                        if ((TypeMode === "Dual") || (TypeMode === "Pokemon" && pokemon.type.length > 1)) {
                            dispatchAnswerObject({
                                command: 'SWITCH_MULTIPLIER',
                                payload: { type, multiplier }
                            });
                        }
                    }}
                >
                    {multiplier}
                </Button>
            )}
        </div>
    );
}

export default DraggableType;