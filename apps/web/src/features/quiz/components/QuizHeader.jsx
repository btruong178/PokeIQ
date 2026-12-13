/**
 * @file QuizHeader component for the quiz.
 */

import { getDefenderTypes } from '../logic/quiz-data.js';
import '../type-colors.css';
import './QuizHeader.css';
import { styleLookup } from '../drag-drop/type-styles.js';
import UnSelectedButtons from '../drag-drop/UnselectedZone.jsx';
import { Container, Row, Col, Button } from 'react-bootstrap';
import HowToPlayModal from './HowToPlayModal.jsx';
import useIsMobile from 'shared/hooks/use-is-mobile.js';
import { useState } from 'react';

/**
 * @memberof module:Quiz
 * @description
 * Header is a React component that renders the header section of the quiz interface.
 * Displays the current quiz configuration and provides buttons for randomizing, re-selecting, etc.
 * Also renders the UnSelectedButtons component
 * @param {Object} props - The component's properties
 * @param {string} props.selectedSingleType - The selected single Pokémon type
 * @param {string} props.selectedDualType1 - The selected first dual Pokémon type
 * @param {string} props.selectedDualType2 - The selected second dual Pokémon type
 * @param {boolean} props.random - Indicates if the quiz is in random mode.
 * @param {string} props.TypeMode - The current type mode ("Single", "Dual", or "Pokemon")
 * @param {module:QuizLogic~QuizPokemon} props.pokemon - Current Pokémon or pre-selection placeholder.
 * @param {function(): void} props.onReselect - Clears the round and returns to setup.
 * @param {function(): void} props.formHandleSubmit - Loads another round using the current quiz settings.
 * @param {module:QuizReducers~responseState} props.AnswerObject - Current answer board.
 * @param {function(Object): void} props.dispatchAnswerObject - Sends an update to the answer reducer.
 * @returns {React.ReactElement} The QuizHeader component
 */
const QuizHeader = ({
    selectedSingleType,
    selectedDualType1,
    selectedDualType2,
    random,
    TypeMode,
    pokemon,
    onReselect,
    formHandleSubmit,
    AnswerObject,
    dispatchAnswerObject
}) => {
    const [ShowHowToPlayModal, setShowHowToPlayModal] = useState(false);
    const isMobile = useIsMobile();
    const defenderTypes = getDefenderTypes({
        TypeMode, selectedSingleType, selectedDualType1, selectedDualType2, pokemon,
    });

    return (
        <div className={isMobile ? "quiz-header-container picker-header" : "quiz-header-container"}>
            <Container fluid>
                <Row className="justify-content-center">
                    <Col xs={12} md={isMobile ? 12 : 4}>
                        <section className="quiz-info" aria-label="Quiz Selection">
                            <h2>Quiz Selection</h2>
                            <div className="selection-settings">
                                <span>Mode <strong>{TypeMode === 'Pokemon' ? 'Pokémon' : TypeMode}</strong></span>
                                <span>Random <strong className={random ? 'random-on' : 'random-off'}>{random ? 'On' : 'Off'}</strong></span>
                            </div>
                            <div className="selection-defender" aria-live="polite">
                                <strong>{TypeMode === 'Pokemon' ? pokemon.name : 'Defender'}</strong>
                                {defenderTypes.map((type, index) => (
                                    <span key={index} className={styleLookup[type]}>{type}</span>
                                ))}
                            </div>
                            <div className="quiz-info-buttons">
                                {random && (
                                    <Button
                                        variant='none'
                                        className='randomize-button'
                                        onClick={() => { dispatchAnswerObject({ command: "RESET" }); formHandleSubmit(); }}
                                    >
                                        Randomize Again
                                    </Button>
                                )}
                                <Button
                                    variant="none"
                                    className="reselect-button"
                                    onClick={onReselect}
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
                        </section>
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

export default QuizHeader;