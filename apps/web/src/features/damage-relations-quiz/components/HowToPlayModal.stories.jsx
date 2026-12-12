/** @file Open and dismiss the quiz instructions. */
import HowToPlayModal from './HowToPlayModal.jsx';
import { useState } from 'react';

export default {
    title: 'Damage Relations Quiz/HowToPlayModal',
    component: HowToPlayModal,
};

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
    },
};
