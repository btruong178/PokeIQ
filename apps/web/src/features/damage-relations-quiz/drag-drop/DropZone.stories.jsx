/** @file Explore DropZone with a partially filled board and the production answer reducer. */
import DropZone from './DropZone.jsx';
import { charizard, useExampleBoard, withDragProvider } from '../../../../.storybook/quiz-examples.jsx';

export default {
    title: 'Damage Relations Quiz/React-dnd/DropZone',
    component: DropZone,
    decorators: [withDragProvider],
    args: { type_effectiveness: 'Weak-To', TypeMode: 'Dual' },
    argTypes: {
        type_effectiveness: { control: 'select', options: ['unSelected', 'Immune-To', 'Resistant-To', 'Normally-Damaged', 'Weak-To'] },
        TypeMode: { control: 'select', options: ['Single', 'Dual'] },
    },
};

function BoardExample(args) {
    const [board, dispatch] = useExampleBoard();
    const props = { AnswerObject: board, dispatchAnswerObject: dispatch, TypeMode: 'Dual', pokemon: charizard };
    const zone = args.type_effectiveness;
    return <DropZone {...props} TypeMode={args.TypeMode} type_effectiveness={zone} type_multiplier={Object.keys(board[zone])[0]} />;
}

export const PartialRound = { render: args => <BoardExample {...args} /> };
