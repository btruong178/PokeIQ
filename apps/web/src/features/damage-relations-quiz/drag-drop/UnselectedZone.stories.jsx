/** @file Explore UnselectedZone with a partially filled board and the production answer reducer. */
import UnselectedZone from './UnselectedZone.jsx';
import { charizard, useExampleBoard, withDragProvider } from '../../../../.storybook/quiz-examples.jsx';
import TypeEffectivenessZones from './TypeEffectivenessZones.jsx';

export default {
    title: 'Damage Relations Quiz/React-dnd/UnselectedZone',
    component: UnselectedZone,
    decorators: [withDragProvider],
};

function BoardExample() {
    const [board, dispatch] = useExampleBoard();
    const props = { AnswerObject: board, dispatchAnswerObject: dispatch, TypeMode: 'Dual', pokemon: charizard };
    return <>
        <UnselectedZone {...props} />
        <div className="type-effectiveness-zones-container"><TypeEffectivenessZones {...props} /></div>
    </>;
}

export const PartialRound = { render: () => <BoardExample /> };
