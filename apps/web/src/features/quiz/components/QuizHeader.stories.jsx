/**
 * @file Shows the quiz header for representative quiz configurations.
 * @module storybook/Quiz/Components/QuizHeader
 */

import QuizHeader from "./QuizHeader.jsx";
import { defaultResponseState } from "../logic/quiz-defaults.js";
import { action } from "storybook/actions";
import { useArgs } from "storybook/preview-api";
import { availableTypes, getRandomPokemon, getRandomSingleType, getRandomDualType } from "../logic/quiz-data.js";

import { withDragProvider, charizard, examples } from '../../../../.storybook/quiz-examples.jsx';

const meta = {
    parameters: {
        docs: { description: { component: 'Change the defender in Controls or randomize a new selection. Re-select logs an action.' } },
    },
    decorators: [withDragProvider],
    title: 'Quiz/QuizHeader',
    component: QuizHeader,
    argTypes: {
        selectedSingleType: {
            control: 'select',
            options: availableTypes
        },
        selectedDualType1: {
            control: 'select',
            options: availableTypes
        },
        selectedDualType2: {
            control: 'select',
            options: availableTypes
        },
        random: {
            control: 'boolean'
        },
        TypeMode: {
            control: 'select',
            options: ['Single', 'Dual', 'Pokemon']
        },
        pokemon: {
            control: 'select',
            options: examples.map(entry => entry.name),
            mapping: Object.fromEntries(examples.map(entry => [entry.name, entry])),
        },
        AnswerObject: {
            control: false,
            table: { disable: true },
        },
        onReselect: {
            control: false,
            table: { disable: true },
        },
        formHandleSubmit: {
            control: false,
            table: { disable: true },
        },
        dispatchAnswerObject: {
            control: false,
            table: { disable: true },
        }
    },
    args: {
        selectedSingleType: 'Fire',
        selectedDualType1: 'Water',
        selectedDualType2: 'Flying',
        random: false,
        TypeMode: 'Single',
        pokemon: charizard.name,
        onReselect: action('Re-select'),
        AnswerObject: defaultResponseState,
        dispatchAnswerObject: action('Board update'),
    },
};

export default meta;
/**
 * Quiz header with editable settings for the selected quiz mode.
 */
export const Single = {
    render: (args) => {
        const [, updateArgs] = useArgs();

        const handleRandomize = () => {
            action('Randomize')({ Action: 'Re-initializes quiz with random selections' });

            if (args.TypeMode === 'Single') {
                updateArgs({ selectedSingleType: getRandomSingleType() });
            } else if (args.TypeMode === 'Dual') {
                const [type1, type2] = getRandomDualType();
                updateArgs({ selectedDualType1: type1, selectedDualType2: type2 });
            } else if (args.TypeMode === 'Pokemon') {
                updateArgs({ pokemon: getRandomPokemon() });
            }
        };
        return <QuizHeader {...args} formHandleSubmit={handleRandomize} />;
    }
};
export const Dual = { ...Single, args: { TypeMode: 'Dual' } };
export const Random = { ...Single, args: { random: true } };
export const Pokemon = { ...Single, args: { TypeMode: 'Pokemon', random: true } };
