/** @file Review and edit a partial Fire/Flying round, or reveal the answer key. */
import { expect, within } from 'storybook/test';
import QuizReview from './QuizReview.jsx';
import { charizard, defenderTypes, incorrectBoard, perfectBoard, useExampleBoard } from '../../../../.storybook/quiz-examples.jsx';
import { useState } from 'react';
import AnswerKey from './AnswerKey.jsx';
import { action } from 'storybook/actions';

const meta = {
    parameters: {
        docs: { description: { component: 'Inspect hints, check your placements, or confirm Give up to reveal the answer key.' } },
    },
    title: 'Quiz/QuizReview',
    component: QuizReview,
};

export default meta;

/** Preserve the board while switching between review and reveal. */
function ReviewExample({ initialBoard }) {
    const [board, dispatch] = useExampleBoard(initialBoard);
    const [revealed, setRevealed] = useState(false);
    if (revealed) {
        return <AnswerKey board={board} defenderTypes={defenderTypes} pokemonName={charizard.name}
            onNewRound={() => { dispatch({ command: 'RESET' }); setRevealed(false); }} />;
    }
    return <QuizReview board={board} defenderTypes={defenderTypes} dispatch={dispatch}
        onReveal={() => { action('Reveal answers')(); setRevealed(true); }} />;
}

export const PartialRound = { render: () => <ReviewExample /> };

/** Check dialogs in the document body because Bootstrap renders them outside the canvas. */
function openReview(button, title, score) {
    return async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: button }));
        const dialog = await within(document.body).findByRole('dialog', { name: title });
        await expect(dialog).toBeInTheDocument();
        if (score) await expect(dialog).toHaveTextContent(score);
        return dialog;
    };
}

export const ZoneHints = {
    ...PartialRound,
    play: async context => {
        const dialog = await openReview('Hint', 'Zone hints')(context);
        const row = within(dialog).getByRole('row', { name: /Weak To/ });
        const counts = within(row).getAllByRole('cell').map(cell => cell.textContent);
        await expect(counts).toEqual(['3', '1', '1']);
        await expect(dialog).toHaveTextContent('15 of 18 types');
    },
};
export const Submitted = {
    ...PartialRound,
    play: async context => {
        const dialog = await openReview('Submit answers', 'Quiz results', '1 of 18 correct')(context);
        const review = within(dialog);
        await expect(review.getByRole('list', { name: 'Immune To' })).toHaveTextContent('Ground');
        await expect(review.getByRole('list', { name: 'Move out of Weak To' })).toHaveTextContent('Grass');
        await expect(review.getByRole('list', { name: 'Check multiplier in Weak To' })).toHaveTextContent('Rock');
        await expect(dialog).toHaveTextContent('15 Unplaced');
    },
};
export const GiveUpConfirmation = { ...PartialRound, play: openReview('Give up', 'Give up this round?', '3 of 18 types') };
export const PerfectRound = {
    render: () => <ReviewExample initialBoard={perfectBoard} />,
    play: openReview('Submit answers', 'Quiz results', '18 of 18 correct'),
};

export const AllIncorrect = {
    render: () => <ReviewExample initialBoard={incorrectBoard} />,
    play: openReview('Submit answers', 'Quiz results', '18 Incorrect'),
};
