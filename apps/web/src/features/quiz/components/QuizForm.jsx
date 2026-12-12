/**
 * @file QuizForm component for the quiz.
 */

import { useEffect } from "react";
import { availableTypes } from "../logic/quiz-data.js";
import { styleLookup } from "../drag-drop/type-styles.js";
import "../quiz-select.css";
import "./QuizForm.css";
import { Container, Button, Form } from "react-bootstrap";

const typeOptions = (
    <>
        <option value="">Choose a type</option>
        {availableTypes.map(type => (
            <option key={type} value={type} className={styleLookup[type]}>{type}</option>
        ))}
    </>
);

/**
 * @memberof module:Quiz
 * @description
 * QuizForm is the component that renders the form for selecting quiz options in the quiz interface.
 * It allows users to select random mode, type mode, and specific types before starting the quiz.
 * @param {Object} props - The component properties.
 * @param {boolean} props.random - Indicates if the quiz is in random mode.
 * @param {string} props.TypeMode - The current type mode ("Single", "Dual", or "Pokemon").
 * @param {string} props.selectedSingleType - The currently selected single Pokémon type.
 * @param {string} props.selectedDualType1 - The currently selected first dual Pokémon type.
 * @param {string} props.selectedDualType2 - The currently selected second dual Pokémon type.
 * @param {function(boolean): void} props.setRandom - Toggles random selection.
 * @param {function(string): void} props.setTypeMode - Changes the quiz mode.
 * @param {Function} props.handleTypeChange - Handler for single type input changes.
 * @param {Function} props.handleTypeChange1 - Handler for first dual type input changes.
 * @param {Function} props.handleTypeChange2 - Handler for second dual type input changes.
 * @param {function(): void} props.formHandleSubmit - Loads a round for the selected mode.
 * @returns {React.ReactElement} The QuizForm component.
 */

const QuizForm = ({
    random,
    TypeMode,
    selectedSingleType,
    selectedDualType1,
    selectedDualType2,
    setRandom,
    setTypeMode,
    handleTypeChange,
    handleTypeChange1,
    handleTypeChange2,
    formHandleSubmit,
}) => {
    useEffect(() => {
        if (random) {
            handleTypeChange({ target: { value: "" } });
            handleTypeChange1({ target: { value: "" } });
            handleTypeChange2({ target: { value: "" } });
        }
        if (!random && TypeMode === "Pokemon") {
            setTypeMode("Single");
            handleTypeChange({ target: { value: "" } });
        }
    }, [random]);
    useEffect(() => {
        if (TypeMode === "Single") {
            handleTypeChange1({ target: { value: "" } });
            handleTypeChange2({ target: { value: "" } });
        } else if (TypeMode === "Dual") {
            handleTypeChange({ target: { value: "" } });
        }
    }, [TypeMode]);
    return (
        <Container fluid className="form-container background">
            <header className="form-header">
                <h1><span aria-hidden="true">✦</span> PokeIQ <span aria-hidden="true">✦</span></h1>
                <p>Think you know your Pokémon type matchups?</p>
                <em>Let’s put your knowledge to the test!</em>
            </header>

            <div className="welcome-guide">
                <p>
                    <span aria-hidden="true">🎯</span>
                    <strong>Choose your defender</strong>
                    Pick one or two types, or turn on Random Mode for a surprise!
                </p>
                <p>
                    <span aria-hidden="true">⚡</span>
                    <strong>Test your knowledge</strong>
                    Sort all 18 attacking types by how much damage they deal.
                </p>
                <p><span aria-hidden="true">🏆</span>Can you get all 18 right?</p>
            </div>

            <div className="toggles-options">
                <div className="random-toggle">
                    <Form.Label htmlFor="random">Random Mode</Form.Label>
                    <Form.Check
                        type="switch"
                        role="switch"
                        id="random"
                        checked={random}
                        onChange={() => setRandom(!random)}
                    />
                </div>

                <div className="type-mode-toggle">
                    <Form.Group controlId="type-mode-toggle">
                        <Form.Label>Type Mode</Form.Label>
                        <Form.Select
                            className="quiz-select"
                            value={TypeMode}
                            onChange={(e) => setTypeMode(e.target.value)}
                        >
                            <option value="Single">Single</option>
                            <option value="Dual">Dual</option>
                            {random && <option value="Pokemon">Pokemon</option>}
                        </Form.Select>
                    </Form.Group>
                </div>

                {!random && TypeMode === "Single" && (
                    <Container className="single-type-select">
                        <Form.Group controlId="single-type-select">
                            <Form.Label>Choose a Type</Form.Label>
                            <Form.Select
                                className={`quiz-select ${styleLookup[selectedSingleType] ?? ""}`}
                                value={selectedSingleType}
                                onChange={handleTypeChange}
                            >
                                {typeOptions}
                            </Form.Select>
                        </Form.Group>
                    </Container>
                )}

                {!random && TypeMode === "Dual" && (
                    <Container className="dual-type-select">
                        <Form.Group controlId="dual-type-select-1">
                            <Form.Label>Choose Type 1</Form.Label>
                            <Form.Select
                                className={`quiz-select ${styleLookup[selectedDualType1] ?? ""}`}
                                value={selectedDualType1}
                                onChange={handleTypeChange1}
                            >
                                {typeOptions}
                            </Form.Select>
                        </Form.Group>

                        <Form.Group controlId="dual-type-select-2">
                            <Form.Label>Choose Type 2</Form.Label>
                            <Form.Select
                                className={`quiz-select ${styleLookup[selectedDualType2] ?? ""}`}
                                value={selectedDualType2}
                                onChange={handleTypeChange2}
                            >
                                {typeOptions}
                            </Form.Select>
                        </Form.Group>
                    </Container>
                )}
            </div>
            <Button
                variant="primary"
                className="submit-button-container"
                onClick={formHandleSubmit}
            >
                Start Quiz
            </Button>
        </Container>
    );
};

export default QuizForm;
