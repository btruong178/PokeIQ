/** @file Compare partial, unanswered, perfect, and fully incorrect rounds. */
import { expect, within } from 'storybook/test';
import AnswerKey from './AnswerKey.jsx';
import { charizard, defenderTypes, partialBoard, perfectBoard, incorrectBoard } from '../../../../.storybook/quiz-examples.jsx';
import { action } from 'storybook/actions';
import { defaultResponseState } from '../logic/quiz-defaults.js';

const meta = {
    parameters: {
        docs: { description: { component: 'Compare submitted placements with the chart. Unplaced attacks count separately from incorrect answers.' } },
    },
    title: 'Quiz/AnswerKey',
    component: AnswerKey,
};

export default meta;

export const PartiallyCorrect = {
    play: async ({ canvas }) => {
        const weak = within(canvas.getByRole('list', { name: '4×' }));
        await expect(weak.getByText('Rock')).toBeVisible();
        await expect(weak.getByText('You chose 2×')).toBeVisible();
        await expect(canvas.getAllByRole('listitem')).toHaveLength(18);
        await expect(canvas.getByText('✓ Correct')).toBeVisible();
    },
    args: { board: partialBoard, defenderTypes, pokemonName: charizard.name, onNewRound: action('New round') },
};

export const Unanswered = {
    args: { board: defaultResponseState, defenderTypes: ['Fire'], onNewRound: action('New round') },
};

export const PerfectScore = {
    args: { ...PartiallyCorrect.args, board: perfectBoard },
    play: async ({ canvas }) => {
        await expect(canvas.getByText('correct', { exact: true })).toHaveTextContent('18 of 18 correct');
        await expect(canvas.getByText('incorrect')).toHaveTextContent('0 incorrect');
        await expect(canvas.getByText('unplaced')).toHaveTextContent('0 unplaced');
    },
};

export const AllIncorrect = {
    args: { ...PartiallyCorrect.args, board: incorrectBoard },
    play: async ({ canvas }) => {
        await expect(canvas.getByText('correct', { exact: true })).toHaveTextContent('0 of 18 correct');
        await expect(canvas.getByText('incorrect')).toHaveTextContent('18 incorrect');
        await expect(canvas.getByText('unplaced')).toHaveTextContent('0 unplaced');
    },
};
