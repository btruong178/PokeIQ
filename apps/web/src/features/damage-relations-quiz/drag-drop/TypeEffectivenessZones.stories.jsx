/** @file Explore TypeEffectivenessZones with a partially filled board and the production answer reducer. */
import TypeEffectivenessZones from './TypeEffectivenessZones.jsx';
import { charizard, useExampleBoard, withDragProvider } from '../../../../.storybook/quiz-examples.jsx';
import UnselectedZone from './UnselectedZone.jsx';

export default {
    title: 'Damage Relations Quiz/React-dnd/TypeEffectivenessZones',
    component: TypeEffectivenessZones,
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

export const MobilePicker = { ...PartialRound, globals: { viewport: { value: 'mobile1', isRotated: false } } };
