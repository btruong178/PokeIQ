/**
 * @file Module for the Damage Relations Quiz component, which serves as the main entry point for the quiz interface.
 * Quiz manages the overall state and flow of the quiz as it compiles all other components together.
 * @module DamageRelations-Quiz
 */

import { useReducer, useRef, useState } from "react";
import { loadQuizRound } from "../model/quiz-modes.js";
import { defaultPokemon, defaultResponseState } from "../model/quiz-defaults.js";
import { userResponseReducer } from "../model/quiz-response-reducer.js";
// Components
import DamageRelationsForm from "./QuizForm.jsx";
import DamageRelationsHeader from "./QuizHeader.jsx";
import TypeEffectivenessZones from "../drag-drop/TypeEffectivenessZones.jsx";
import ErrorModal from 'shared/ui/error-modal/ErrorModal.jsx';
// CSS
import './DamageRelationsQuiz.css';


/**
 * @memberof module:DamageRelations-Quiz
 * @description
 * Main component and entry point for the Damage Relations Quiz webpage. Manages the overall state and flow of the quiz.
 * Renders the form for quiz configuration and the quiz interface based on the current state.
 * @returns {React.ReactElement} The main component for the Damage Relations Quiz webpage
 */

function DamageRelationsQuiz() {
    // State hooks for quiz configuration and data management
    const [selectedSingleType, setSelectedSingleType] = useState("");
    const [selectedDualType1, setSelectedDualType1] = useState("");
    const [selectedDualType2, setSelectedDualType2] = useState("");
    const [random, setRandom] = useState(true);
    const [TypeMode, setTypeMode] = useState("Single");
    const [modalMessage, setModalMessage] = useState(null);
    const [round, setRound] = useState(null);
    const requestId = useRef(0);
    const [AnswerObject, dispatchAnswerObject] = useReducer(userResponseReducer, defaultResponseState);

    const handleTypeChange = e => setSelectedSingleType(e.target.value);
    const handleTypeChange1 = e => setSelectedDualType1(e.target.value);
    const handleTypeChange2 = e => setSelectedDualType2(e.target.value);
    const reselect = () => {
        requestId.current += 1;
        setRound(null);
    };
    const formHandleSubmit = async () => {
        const id = ++requestId.current;
        try {
            const result = await loadQuizRound(TypeMode, {
                random, selectedSingleType, selectedDualType1, selectedDualType2,
            });
            if (id === requestId.current) {
                setModalMessage(null);
                setRound({ ...result, mode: TypeMode, random });
            }
        } catch (error) {
            if (id === requestId.current) setModalMessage(error.message);
        }
    };

    return (
        <div className="damage-relations-container">
            {!round ? (
                <DamageRelationsForm
                    random={random}
                    TypeMode={TypeMode}
                    selectedSingleType={selectedSingleType}
                    selectedDualType1={selectedDualType1}
                    selectedDualType2={selectedDualType2}
                    setRandom={setRandom}
                    setTypeMode={setTypeMode}
                    handleTypeChange={handleTypeChange}
                    handleTypeChange1={handleTypeChange1}
                    handleTypeChange2={handleTypeChange2}
                    formHandleSubmit={formHandleSubmit}
                />
            ) : (
                <>
                    <DamageRelationsHeader
                        selectedSingleType={round.types[0]}
                        selectedDualType1={round.types[0]}
                        selectedDualType2={round.types[1]}
                        random={round.random}
                        TypeMode={round.mode}
                        pokemon={round.pokemon ?? defaultPokemon}
                        onReselect={reselect}
                        formHandleSubmit={formHandleSubmit}
                        AnswerObject={AnswerObject}
                        dispatchAnswerObject={dispatchAnswerObject}
                    />
                    <div className="type-effectiveness-zones-container">
                        <TypeEffectivenessZones
                            AnswerObject={AnswerObject}
                            dispatchAnswerObject={dispatchAnswerObject}
                            pokemon={round.pokemon ?? defaultPokemon}
                            TypeMode={round.mode}
                        />
                    </div>
                </>
            )}

            {modalMessage !== null && (
                <ErrorModal message={modalMessage} onClose={() => setModalMessage(null)} />
            )}
        </div>
    );
}

export default DamageRelationsQuiz;