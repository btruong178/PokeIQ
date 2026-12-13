/** @file Open and dismiss the quiz instructions. */
import { expect, within } from 'storybook/test';
import HowToPlayModal from './HowToPlayModal.jsx';
import { useState } from 'react';

const meta = {
    parameters: {
        docs: { description: { component: 'Open the instructions and dismiss them to return to the round.' } },
    },
    title: 'Quiz/HowToPlayModal',
    component: HowToPlayModal,
};

export default meta;

function InstructionsExample() {
    const [open, setOpen] = useState(false);
    return <>
        <button onClick={() => setOpen(true)}>How to Play</button>
        {open && <HowToPlayModal onClose={() => setOpen(false)} />}
    </>;
}

export const Instructions = {
    render: () => <InstructionsExample />,
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'How to Play' }));
        await expect(await within(document.body).findByRole('dialog', { name: 'How to Play' })).toBeInTheDocument();
    },
};
