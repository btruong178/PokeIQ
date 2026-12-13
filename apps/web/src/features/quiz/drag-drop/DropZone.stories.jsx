/** @file Explore DropZone with a partially filled board and the production answer reducer. */
import { defaultResponseState } from '../logic/quiz-defaults.js';
import DropZone from './DropZone.jsx';
import { charizard, mobileViewport, useExampleBoard, withDragProvider } from '../../../../.storybook/quiz-examples.jsx';

const meta = {
    parameters: {
        docs: { description: { component: 'Choose a zone in Controls. In the mobile example, use the picker to add or remove attacks.' } },
    },
    title: 'Quiz/React-dnd/DropZone',
    component: DropZone,
    decorators: [withDragProvider],
    args: { type_effectiveness: 'Weak-To', TypeMode: 'Dual' },
    argTypes: {
        type_effectiveness: { control: 'select', options: ['unSelected', 'Immune-To', 'Resistant-To', 'Normally-Damaged', 'Weak-To'] },
        TypeMode: { control: 'select', options: ['Single', 'Dual'] },
    },
};

export default meta;

function BoardExample(args) {
    const [board, dispatch] = useExampleBoard(args.initialBoard);
    const props = { AnswerObject: board, dispatchAnswerObject: dispatch, TypeMode: 'Dual', pokemon: charizard };
    const zone = args.type_effectiveness;
    return <DropZone {...props} TypeMode={args.TypeMode} type_effectiveness={zone} type_multiplier={Object.keys(board[zone])[0]} />;
}

export const Populated = { render: args => <BoardExample {...args} /> };
export const Empty = { render: args => <BoardExample {...args} initialBoard={defaultResponseState} /> };
export const Mobile = { ...Populated, globals: mobileViewport };
