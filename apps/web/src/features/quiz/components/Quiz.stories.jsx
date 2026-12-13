/** @file Run the three quiz phases with the production drag-and-drop provider. */
import Quiz from './Quiz.jsx';
import { withDragProvider } from '../../../../.storybook/quiz-examples.jsx';

const meta = {
    parameters: {
        docs: { description: { component: 'Choose a defender, place attacks, and review a round using the bundled type chart.' } },
    },
    title: 'Quiz/Overview',
    component: Quiz,
    decorators: [withDragProvider],
};

export default meta;

export const PlayableRound = {};
