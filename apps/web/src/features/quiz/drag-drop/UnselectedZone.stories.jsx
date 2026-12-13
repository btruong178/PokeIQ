/** @file Explore UnselectedZone with a partially filled board and the production answer reducer. */
import UnselectedZone from './UnselectedZone.jsx';

import { BoardExample, withDragProvider } from '../../../../.storybook/quiz-examples.jsx';

const meta = {
    parameters: {
        docs: { description: { component: 'Drag an unassigned attack into a zone or click a placed attack to return it to this list.' } },
    },
    title: 'Quiz/React-dnd/UnselectedZone',
    component: UnselectedZone,
    decorators: [withDragProvider],
};

export default meta;

export const PartialRound = { render: () => <BoardExample /> };
