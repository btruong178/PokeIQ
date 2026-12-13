/**
 * @file Module for the quiz component, which serves as the main entry point for the quiz interface.
 * Quiz manages the overall state and flow of the quiz as it compiles all other components together.
 * @module Quiz
 */

import { useReducer, useState } from "react";
// Logic and handlers
import { getDefenderTypes, getType, getDualType, getRandomSingleType, getRandomDualType, getRandomPokemon } from "../logic/quiz-data.js";
import { defaultPokemon, defaultResponseState } from "../logic/quiz-defaults.js";
import { userResponseReducer } from "../logic/quiz-response-reducer.js";
// Components
import AnswerKey from "./AnswerKey.jsx";
import QuizReview from "./QuizReview.jsx";
import QuizForm from "./QuizForm.jsx";
import QuizHeader from "./QuizHeader.jsx";
import TypeEffectivenessZones from "../drag-drop/TypeEffectivenessZones.jsx";
import ErrorModal from 'shared/ui/error-modal/ErrorModal.jsx';
// CSS
import './Quiz.css';


/**
 * @memberof module:Quiz
 * @description
 * Main component and entry point for the quiz. Manages the overall state and flow of the quiz.
 * Owns the setup, playing, and revealed phases. Giving up preserves the submitted board until the player starts a new round.
 * @returns {React.ReactElement} The main component for the quiz
 */

function Quiz() {
    const [phase, setPhase] = useState("setup");
    // State hooks for quiz configuration and data management
    const [selectedSingleType, setSelectedSingleType] = useState("");
    const [selectedDualType1, setSelectedDualType1] = useState("");
    const [selectedDualType2, setSelectedDualType2] = useState("");
    const [pokemon, setPokemon] = useState(defaultPokemon);
    const [random, setRandom] = useState(true);
    const [TypeMode, setTypeMode] = useState("Single");
    // State for managing modal messages and visibility
    const [modalMessage, setModalMessage] = useState("");
    const [showModal, setShowModal] = useState(false);
    // Reducer for managing the answer object state
    const [AnswerObject, dispatchAnswerObject] = useReducer(userResponseReducer, defaultResponseState);
    const showErrorModal = (msg) => {
        setModalMessage(msg);
        setShowModal(true);
    };
    const closeModal = () => {
        setShowModal(false);
        setModalMessage("");
    };
    // New screens start at the top. Preserve scroll during moves and dialog reviews.
    const showPhase = next => {
        setPhase(next);
        if (window.scrollY || window.scrollX) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };
    const formHandleSubmit = () => {
        try {
            if (TypeMode === "Single") {
                const type = random ? getRandomSingleType() : selectedSingleType;
                getType(type);
                setSelectedSingleType(type);
            } else if (TypeMode === "Dual") {
                const [first, second] = random ? getRandomDualType() : [selectedDualType1, selectedDualType2];
                getDualType(first, second);
                setSelectedDualType1(first);
                setSelectedDualType2(second);
            } else {
                if (!random) throw new Error("Random Pokémon only when ‘Random’ is selected.");
                setPokemon(getRandomPokemon());
            }
            showPhase("playing");
        } catch (error) {
            showErrorModal(error.message);
        }
    };

    const defenderTypes = getDefenderTypes({
        TypeMode, selectedSingleType, selectedDualType1, selectedDualType2, pokemon,
    });

    const returnToSetup = () => {
        dispatchAnswerObject({ command: "RESET" });
        showPhase("setup");
    };

    if (phase === "revealed") {
        return <AnswerKey board={AnswerObject} defenderTypes={defenderTypes}
            pokemonName={TypeMode === "Pokemon" ? pokemon.name : null} onNewRound={returnToSetup} />;
    }

    return (
        <div className="quiz-container">
            {phase === "setup" ? (
                <QuizForm
                    random={random}
                    TypeMode={TypeMode}
                    selectedSingleType={selectedSingleType}
                    selectedDualType1={selectedDualType1}
                    selectedDualType2={selectedDualType2}
                    setRandom={setRandom}
                    setTypeMode={setTypeMode}
                    handleTypeChange={setSelectedSingleType}
                    handleTypeChange1={setSelectedDualType1}
                    handleTypeChange2={setSelectedDualType2}
                    formHandleSubmit={formHandleSubmit}
                />
            ) : (
                <>
                    <QuizHeader
                        selectedSingleType={selectedSingleType}
                        selectedDualType1={selectedDualType1}
                        selectedDualType2={selectedDualType2}
                        random={random}
                        TypeMode={TypeMode}
                        pokemon={pokemon}
                        onReselect={returnToSetup}
                        formHandleSubmit={formHandleSubmit}
                        AnswerObject={AnswerObject}
                        dispatchAnswerObject={dispatchAnswerObject}
                    />
                    <div className="type-effectiveness-zones-container">
                        <TypeEffectivenessZones
                            AnswerObject={AnswerObject}
                            dispatchAnswerObject={dispatchAnswerObject}
                            pokemon={pokemon}
                            TypeMode={TypeMode}
                        />
                    </div>
                    <QuizReview defenderTypes={defenderTypes} board={AnswerObject} dispatch={dispatchAnswerObject}
                        onReveal={() => showPhase("revealed")} />
                </>
            )}

            {showModal && (
                <ErrorModal message={modalMessage} onClose={closeModal} />
            )}
        </div>
    );
}

export default Quiz;