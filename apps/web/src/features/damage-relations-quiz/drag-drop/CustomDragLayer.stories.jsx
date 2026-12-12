/** @file Explore CustomDragLayer with a partially filled board and the production answer reducer. */
import CustomDragLayer from './CustomDragLayer.jsx';
import { charizard, useExampleBoard, withDragProvider } from '../../../../.storybook/quiz-examples.jsx';
import UnselectedZone from './UnselectedZone.jsx';
import TypeEffectivenessZones from './TypeEffectivenessZones.jsx';

export default {
    title: 'Damage Relations Quiz/React-dnd/CustomDragLayer',
    component: CustomDragLayer,
    decorators: [withDragProvider],
};

function BoardExample() {
    const [board, dispatch] = useExampleBoard();
    const props = { AnswerObject: board, dispatchAnswerObject: dispatch, TypeMode: 'Dual', pokemon: charizard };
    return <>
        <UnselectedZone {...props} />
        <div className="type-effectiveness-zones-container"><TypeEffectivenessZones {...props} /></div>
        <CustomDragLayer />
    </>;
}

export const PartialRound = { render: () => <BoardExample /> };
