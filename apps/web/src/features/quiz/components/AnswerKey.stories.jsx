/** @file Compare partial, unanswered, perfect, and fully incorrect rounds. */
import { expect } from 'storybook/test';
import AnswerKey from './AnswerKey.jsx';
import { charizard, defenderTypes, partialBoard, perfectBoard, incorrectBoard } from '../../../../.storybook/quiz-examples.jsx';
import { action } from 'storybook/actions';
import { defaultResponseState } from '../logic/quiz-defaults.js';

export default {
    parameters: {
        docs: { description: { component: 'Compare submitted placements with the chart. Unplaced attacks count separately from incorrect answers.' } },
    },
    title: 'Quiz/AnswerKey',
    component: AnswerKey,
};

export const PartiallyCorrect = {
    args: { board: partialBoard, defenderTypes, pokemonName: charizard.name, onNewRound: action('New round') },
};

export const Unanswered = {
    args: { board: defaultResponseState, defenderTypes: ['Fire'], onNewRound: action('New round') },
};

export const PerfectScore = {
    args: { ...PartiallyCorrect.args, board: perfectBoard },
    play: async ({ canvas }) => expect(canvas.getByText(/18 of 18 correct · 0 unplaced/)).toBeVisible(),
};

export const AllIncorrect = {
    args: { ...PartiallyCorrect.args, board: incorrectBoard },
    play: async ({ canvas }) => expect(canvas.getByText(/0 of 18 correct · 0 unplaced/)).toBeVisible(),
};
