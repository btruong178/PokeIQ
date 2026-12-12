/** @file Preview, cancel, and apply moves to a live two-type board. */
import BulkActions from './BulkActions.jsx';
import { useExampleBoard } from '../../../../.storybook/quiz-examples.jsx';
import { useState } from 'react';

export default {
    title: 'Damage Relations Quiz/BulkActions',
    component: BulkActions,
};

function BulkExample() {
    const [board, dispatch] = useExampleBoard();
    const [open, setOpen] = useState(false);
    return <>
        <button onClick={() => setOpen(true)}>Open bulk actions</button>
        <p>Unselected types: {board.unSelected['N/A'].length}</p>
        {open && <BulkActions board={board} dual dispatch={dispatch} onClose={() => setOpen(false)} />}
    </>;
}

export const DualTypeMove = {
    render: () => <BulkExample />,
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Open bulk actions' }));
    },
};
