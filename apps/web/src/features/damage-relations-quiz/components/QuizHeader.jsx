/**
 * @file DamageRelationsHeader component for the Damage Relations Quiz.
 */

import './QuizHeader.css'
import UnSelectedButtons from '../drag-drop/UnselectedZone.jsx';
import { Container, Row, Col, Button } from 'react-bootstrap';
import HowToPlayModal from './HowToPlayModal.jsx';
import useIsMobile from 'shared/hooks/use-is-mobile.js';
import UnSelectedModal from '../drag-drop/UnselectedModal.jsx';
import { useState } from 'react';

/**
 * @memberof module:DamageRelations-Quiz
 * @description
 * Header is a React component that renders the header section of the Damage Relations Quiz interface.
 * Displays the current quiz configuration and provides buttons for randomizing, re-selecting, etc.
 * Also renders the UnSelectedButtons component
 * @param {Object} props - The component's properties
 * @param {string} props.selectedSingleType - The selected single Pokémon type
 * @param {string} props.selectedDualType1 - The selected first dual Pokémon type
 * @param {string} props.selectedDualType2 - The selected second dual Pokémon type
 * @param {boolean} props.random - Indicates if the quiz is in random mode.
 * @param {string} props.TypeMode - The current type mode ("Single", "Dual", or "Pokemon")
 * @param {module:DamageRelations-Logic~QuizPokemon} props.pokemon - Current Pokémon or pre-selection placeholder.
 * @param {function(boolean): void} props.setQuiz - Switches between quiz setup and the board.
 * @param {function(): Promise<void>} props.formHandleSubmit - Loads another round using the current quiz settings.
 * @param {module:DamageRelations-Reducers~responseState} props.AnswerObject - Current answer board.
 * @param {function(Object): void} props.dispatchAnswerObject - Sends an update to the answer reducer.
 * @returns {React.ReactElement} The DamageRelationsHeader component
 */
const DamageRelationsHeader = ({
    selectedSingleType,
    selectedDualType1,
    selectedDualType2,
    random,
    TypeMode,
    pokemon,
    setQuiz,
    formHandleSubmit,
    AnswerObject,
    dispatchAnswerObject
}) => {
    const [ShowHowToPlayModal, setShowHowToPlayModal] = useState(false);
    const isMobile = useIsMobile();

    return (
        <div className="quiz-header-container">
            <Container fluid>
                <Row className="justify-content-center">
                    <Col xs={12} md={4}>
                        <Container fluid className="quiz-info">
                            <div className="d-flex justify-content-center align-items-center">
                                <h5>Quiz Selection</h5>
                            </div>
                            <hr />
                            <p className="label">Random: <span>{random ? "On" : "Off"}</span></p>
                            <p className="label">Type Mode: <span>{TypeMode}</span></p>
                            <hr />
                            {TypeMode === "Single" && (
                                <>
                                    <p className="label">Type: <span>{selectedSingleType}</span></p>
                                </>
                            )}
                            {TypeMode === "Dual" && (
                                <>
                                    <p className="label">Types: <span>{selectedDualType1}-{selectedDualType2}</span></p>
                                </>
                            )}
                            {TypeMode === "Pokemon" && (
                                <>
                                    <p className="label">Pokemon: <span>{pokemon.name}</span></p>
                                    <p className="label">Type(s): <span>{pokemon.type.join("-")}</span></p>
                                </>
                            )}
                            <div className="quiz-info-buttons">
                                {random && (
                                    <Button
                                        variant='none'
                                        className='randomize-button'
                                        onClick={() => { dispatchAnswerObject({ command: "RESET" }); formHandleSubmit(); console.log("isMobile: ", isMobile); }}
                                    >
                                        Randomize Again
                                    </Button>
                                )}
                                <Button
                                    variant="none"
                                    className="reselect-button"
                                    onClick={() => { dispatchAnswerObject({ command: "RESET" }); setQuiz(false); }}
                                >
                                    Re-select
                                </Button>
                                <Button
                                    variant="none"
                                    className="how-to-play-button"
                                    onClick={() => { setShowHowToPlayModal(true); }}
                                >
                                    How to Play
                                </Button>
                                {ShowHowToPlayModal && <HowToPlayModal onClose={() => setShowHowToPlayModal(false)} />}

                            </div>
                        </Container>
                    </Col>
                    {!isMobile && (
                        <Col xs={12} md={8}>
                            <UnSelectedButtons AnswerObject={AnswerObject} dispatchAnswerObject={dispatchAnswerObject} />
                        </Col>
                    )}
                </Row>
            </Container>
        </div>
    )
}

export default DamageRelationsHeader;