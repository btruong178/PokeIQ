/** @file Explore TypeEffectivenessZones with a partially filled board and the production answer reducer. */
import TypeEffectivenessZones from './TypeEffectivenessZones.jsx';

import { BoardExample, withDragProvider, mobileViewport } from '../../../../.storybook/quiz-examples.jsx';

const meta = {
    parameters: {
        docs: { description: { component: 'Move attacking types between zones by dragging on desktop or choosing a type on mobile.' } },
    },
    title: 'Quiz/React-dnd/TypeEffectivenessZones',
    component: TypeEffectivenessZones,
    decorators: [withDragProvider],
};

export default meta;

export const PartialRound = { render: () => <BoardExample /> };
export const MobilePicker = { ...PartialRound, globals: mobileViewport };
