/** @file Preview, cancel, and apply moves to single and dual boards. */
import { expect, within } from 'storybook/test';
import BulkActions from './BulkActions.jsx';
import { useExampleBoard } from '../../../../.storybook/quiz-examples.jsx';
import { useState } from 'react';

const meta = {
    parameters: {
        docs: { description: { component: 'Choose a source and destination to preview how many types will move. Dual rounds also allow alternate multipliers.' } },
    },
    title: 'Quiz/BulkActions',
    component: BulkActions,
};

export default meta;

function BulkExample({ dual }) {
    const [board, dispatch] = useExampleBoard();
    const [open, setOpen] = useState(false);
    return <>
        <button onClick={() => setOpen(true)}>Open bulk actions</button>
        <p>Unselected types: {board.unSelected['N/A'].length}</p>
        {open && <BulkActions board={board} dual={dual} dispatch={dispatch} onClose={() => setOpen(false)} />}
    </>;
}

export const DualTypeMove = {
    args: { dual: true },
    render: args => <BulkExample {...args} />,
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Open bulk actions' }));
        const dialog = await within(document.body).findByRole('dialog', { name: 'Bulk actions' });
        await expect(within(dialog).getByRole('status')).toHaveTextContent('15 types will move to Normally Damaged · 1×');
    },
};

export const SingleTypeMove = { ...DualTypeMove, args: { dual: false } };
