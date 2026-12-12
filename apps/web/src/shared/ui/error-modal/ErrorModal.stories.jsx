/** @file Open and dismiss a setup validation error. */
import { useState } from 'react';
import ErrorModal from './ErrorModal.jsx';

export default { title: 'Utilities/Error Modal', component: ErrorModal };

function ErrorExample({ message }) {
    const [open, setOpen] = useState(false);
    return <>
        <button onClick={() => setOpen(true)}>Show validation error</button>
        {open && <ErrorModal message={message} onClose={() => setOpen(false)} />}
    </>;
}

export const Default = {
    args: { message: 'Cannot have the same type twice' },
    render: args => <ErrorExample {...args} />,
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Show validation error' }));
    },
};
