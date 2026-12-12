/**
 * @file Module for the Damage Relations Quiz component, which serves as the main entry point for the quiz interface.
 * Quiz manages the overall state and flow of the quiz as it compiles all other components together.
 * @module DamageRelations-Quiz
 */

import { useReducer, useState } from "react";
// Logic and handlers
import { getType, getDualType, getRandomSingleType, getRandomDualType, getRandomPokemon } from "../logic/quiz-data.js";
import { defaultPokemon, defaultResponseState } from "../logic/quiz-defaults.js";
import { userResponseReducer } from "../logic/quiz-response-reducer.js";
// Components
import AnswerKey from "./AnswerKey.jsx";
import QuizReview from "./QuizReview.jsx";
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
 * Owns the setup, playing, and revealed phases. Giving up preserves the submitted board until the player starts a new round.
 * @returns {React.ReactElement} The main component for the Damage Relations Quiz webpage
 */

function DamageRelationsQuiz() {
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
    const handleTypeChange = e => setSelectedSingleType(e.target.value);
    const handleTypeChange1 = e => setSelectedDualType1(e.target.value);
    const handleTypeChange2 = e => setSelectedDualType2(e.target.value);
    const showErrorModal = (msg) => {
        setModalMessage(msg);
        setShowModal(true);
    };
    const closeModal = () => {
        setShowModal(false);
        setModalMessage("");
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
            setPhase("playing");
        } catch (error) {
            showErrorModal(error.message);
        }
    };

    const defenderTypes = {
        Single: [selectedSingleType],
        Dual: [selectedDualType1, selectedDualType2],
        Pokemon: pokemon.type,
    };

    const returnToSetup = () => {
        dispatchAnswerObject({ command: "RESET" });
        setPhase("setup");
    };

    if (phase === "revealed") {
        return <AnswerKey board={AnswerObject} defenderTypes={defenderTypes[TypeMode]}
            pokemonName={TypeMode === "Pokemon" ? pokemon.name : null} onNewRound={returnToSetup} />;
    }

    return (
        <div className="damage-relations-container">
            {phase === "setup" ? (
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
                    <QuizReview defenderTypes={defenderTypes[TypeMode]} board={AnswerObject} dispatch={dispatchAnswerObject}
                        onReveal={() => setPhase("revealed")} />
                </>
            )}

            {showModal && (
                <ErrorModal message={modalMessage} onClose={closeModal} />
            )}
        </div>
    );
}

export default DamageRelationsQuiz;