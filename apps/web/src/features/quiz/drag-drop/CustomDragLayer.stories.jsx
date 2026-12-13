/** @file Explore CustomDragLayer with a partially filled board and the production answer reducer. */
import CustomDragLayer from './CustomDragLayer.jsx';

import { BoardExample, withDragProvider } from '../../../../.storybook/quiz-examples.jsx';

const meta = {
    parameters: {
        docs: { description: { component: 'Drag a type between zones on desktop to see the custom cursor preview.' } },
    },
    title: 'Quiz/React-dnd/CustomDragLayer',
    component: CustomDragLayer,
    decorators: [withDragProvider],
};

export default meta;

export const PartialRound = { render: () => <BoardExample><CustomDragLayer /></BoardExample> };
