/** @file Run the three quiz phases with the production drag-and-drop provider. */
import DamageRelationsQuiz from './DamageRelationsQuiz.jsx';
import { withDragProvider } from '../../../../.storybook/quiz-examples.jsx';

export default {
    title: 'Damage Relations Quiz/DamageRelationsQuiz',
    component: DamageRelationsQuiz,
    decorators: [withDragProvider],
};

export const PlayableRound = {};
