/** @file Review and edit a partial Fire/Flying round, or reveal the answer key. */
import QuizReview from './QuizReview.jsx';
import { charizard, defenderTypes, useExampleBoard } from '../../../../.storybook/quiz-examples.jsx';
import { useState } from 'react';
import AnswerKey from './AnswerKey.jsx';
import { action } from 'storybook/actions';

export default {
    title: 'Damage Relations Quiz/QuizReview',
    component: QuizReview,
};

function ReviewExample() {
    const [board, dispatch] = useExampleBoard();
    const [revealed, setRevealed] = useState(false);
    if (revealed) {
        return <AnswerKey board={board} defenderTypes={defenderTypes} pokemonName={charizard.name}
            onNewRound={() => { dispatch({ command: 'RESET' }); setRevealed(false); }} />;
    }
    return <QuizReview board={board} defenderTypes={defenderTypes} dispatch={dispatch}
        onReveal={() => { action('Reveal answers')(); setRevealed(true); }} />;
}

export const PartialRound = { render: () => <ReviewExample /> };
export const ZoneHints = { ...PartialRound, play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Hint' }));
} };
export const Submitted = { ...PartialRound, play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Submit answers' }));
} };
export const GiveUpConfirmation = { ...PartialRound, play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Give up' }));
} };
