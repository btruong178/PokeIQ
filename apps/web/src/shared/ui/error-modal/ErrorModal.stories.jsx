/** @file Open and dismiss a setup validation error. */
import { expect, within } from 'storybook/test';
import { useState } from 'react';
import ErrorModal from './ErrorModal.jsx';

const meta = {
    parameters: {
        docs: { description: { component: 'Edit the validation message in Controls and use Close to dismiss the error.' } },
    },
    title: 'Utilities/ErrorModal',
    component: ErrorModal,
};

export default meta;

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
    play: async ({ canvas, userEvent, args }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Show validation error' }));
        await expect(await within(document.body).findByText(args.message)).toBeVisible();
    },
};
