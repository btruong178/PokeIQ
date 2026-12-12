/**
 * @file CustomDragLayer component for the Damage Relations Quiz.
 * Which provides a custom drag preview for the draggable Pokémon type buttons.
 */
import React from 'react';
import { useDragLayer } from 'react-dnd';
import './CustomDragLayer.css';
import { styleLookup } from './type-styles.js';

/** Fixed, non-interactive styles that keep the drag preview above the page. */
const layerStyles = {
    position: 'fixed',
    pointerEvents: 'none',
    zIndex: 100,
    left: 0,
    top: 0,
};
// Function to calculate the position of the drag preview based on the current mouse offset
/**
 * Centers the preview at the pointer, or hides it until coordinates are available.
 * @param {{x: number, y: number}|null} offset - Pointer position from React DnD.
 * @returns {Object} Inline preview positioning styles.
 */
function getPreviewPositionStyle(offset) {
    if (!offset) return { display: 'none' };
    const { x, y } = offset;
    const transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    return {
        transform,
        WebkitTransform: transform,
    };
}
/**
 * @memberof module:DamageRelations-ReactDND
 * @description
 * CustomDragLayer is a React component that creates a custom drag layer.
 * Only renders when an item is being dragged.
 * @returns {React.ReactElement|null} The drag preview, or null when not dragging.
 */
const CustomDragLayer = () => {
    // Use the useDragLayer hook to access the current drag state and item information from monitor
    const { item, isDragging, currentOffset } = useDragLayer((monitor) => ({
        item: monitor.getItem(),
        isDragging: monitor.isDragging(),
        currentOffset: monitor.getClientOffset(),
    }));

    if (!isDragging) return null;

    return (
        <div style={layerStyles}>
            <div style={getPreviewPositionStyle(currentOffset)}>
                <div className={["drag-preview", styleLookup[item.type]].join(' ')}>
                    {item.type}
                </div>
            </div>
        </div>
    );
};

export default CustomDragLayer;