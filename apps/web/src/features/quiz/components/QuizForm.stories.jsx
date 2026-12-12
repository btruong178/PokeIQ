/**
 * @file Shows the quiz setup form and its type-selection controls.
 * @module storybook/Quiz/Components/QuizForm
 */
import { useState } from 'react';
import { action } from 'storybook/actions';
import Form from './QuizForm.jsx';

export default {
    parameters: {
        docs: { description: { component: 'Choose a defender or enable random mode to include Pokémon. Start quiz logs the selection in Actions.' } },
    },
    title: 'Quiz/QuizForm',
    component: Form,
    render: args => <FormExample key={JSON.stringify([args.random, args.TypeMode])} {...args} />,
};

/** Keep selections interactive after loading a particular setup preset. */
function FormExample({ random: initialRandom = false, TypeMode: initialMode = 'Single' }) {
    const [random, setRandom] = useState(initialRandom);
    const [TypeMode, setTypeMode] = useState(initialMode);
    const [selectedSingleType, setSelectedSingleType] = useState('');
    const [selectedDualType1, setSelectedDualType1] = useState('');
    const [selectedDualType2, setSelectedDualType2] = useState('');

    return (
        <div className="sb-raw-form">
            <Form
                random={random}
                TypeMode={TypeMode}
                selectedSingleType={selectedSingleType}
                selectedDualType1={selectedDualType1}
                selectedDualType2={selectedDualType2}
                setRandom={setRandom}
                setTypeMode={setTypeMode}
                handleTypeChange={(e) => setSelectedSingleType(e.target.value)}
                handleTypeChange1={(e) => setSelectedDualType1(e.target.value)}
                handleTypeChange2={(e) => setSelectedDualType2(e.target.value)}
                formHandleSubmit={() => action('formHandleSubmit')({
                    random,
                    TypeMode,
                    selectedSingleType,
                    selectedDualType1,
                    selectedDualType2
                })}
            />
        </div>
    );
}

export const Single = {};
export const Dual = { args: { TypeMode: 'Dual' } };
export const Random = { args: { random: true } };
export const Pokemon = { args: { random: true, TypeMode: 'Pokemon' } };
