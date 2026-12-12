/**
 * @file Demonstrates a draggable Pokémon type within a React DnD provider.
 * @module storybook/Damage-Relations-Quiz/React-dnd/Draggable-Types
 */
import DraggableType from "./DraggableType.jsx";
import { defaultPokemon } from "../logic/quiz-defaults.js";
import { HTML5Backend } from 'react-dnd-html5-backend';
import { DndProvider } from 'react-dnd';
import { availableTypes } from "../logic/quiz-data.js";
import { useArgs } from "storybook/preview-api";


export default {
    title: 'Damage Relations Quiz/React-dnd/DraggableType',
    component: DraggableType,
    parameters: {
        docs: {
            description: {
                component: "DraggableType component for the Damage Relations Quiz <br> Represents a draggable Pokémon type button in the quiz <br>"
            }
        }
    },
    args: {
        type: "Fire",
        multiplier: "x2",
        TypeMode: "Dual",
        pokemon: defaultPokemon
    },
    argTypes: {
        type: {
            control: 'select',
            options: availableTypes
        },
        multiplier: {
            control: 'select',
            options: ["x4", "x2", "x1", "x0.5", "x0.25", "x0", "Unselected"],
            mapping: {
                "Unselected": "N/A"
            }
        },
        TypeMode: {
            control: "select",
            options: ["Single", "Dual"]
        },
        pokemon: {
            control: false,
            table: { disable: true }
        },
        dispatchAnswerObject: {
            control: false,
            table: { disable: true }
        }
    }
};

/**
 * Single draggable type button with representative quiz state.
 */
export const Default = {
    render: (args) => {
        const [_, updateArgs] = useArgs();
        const multiplierMapping = {
            "x2": "x4",
            "x4": "x2",
            "x0.5": "x0.25",
            "x0.25": "x0.5",
        }

        const handleDispatch = ({ command }) => {
            if (command === "MOVE_TYPE") {
                updateArgs({ multiplier: "Unselected" });
                return;
            }
            if (args.multiplier === "N/A" || args.multiplier === "x1" || args.multiplier === "x0") {
                return;
            }
            updateArgs(
                { ...args, multiplier: multiplierMapping[args.multiplier] }
            );
        }
        return (
            <DndProvider backend={HTML5Backend}>
                <div className="sb-smaller-type">
                    <DraggableType {...args} dispatchAnswerObject={handleDispatch} />
                </div>
            </DndProvider>
        );
    }
};