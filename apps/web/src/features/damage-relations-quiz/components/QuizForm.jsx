/**
 * @file DamageRelationsForm component for the Damage Relations Quiz.
 */

import { useEffect } from "react";
import { availableTypes } from "../logic/quiz-data.js";
import "./QuizForm.css";
import { Container, Row, Col, Button, Form } from "react-bootstrap";

/**
 * @memberof module:DamageRelations-Quiz
 * @description
 * DamageRelationsForm is the component that renders the form for selecting quiz options in the Damage Relations Quiz interface.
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
 * @returns {React.ReactElement} The DamageRelationsForm component.
 */

const DamageRelationsForm = ({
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
            <Row className="form-header">
                <Col>
                    <h1>Damage Relations</h1>
                    <hr />
                    <p>
                        Welcome to the Damage Relations page!
                    </p>
                    <p>
                        Here you can quiz yourself
                        on damage relations of each type!
                    </p>
                    <p>
                        Select your mode(s) and type(s) to
                        get started.
                    </p>
                </Col>
                <hr />
            </Row>

            <Row className="toggles-options justify-content-center">
                <Col xs="auto" className="random-toggle">
                    <Form.Label htmlFor="random">Random Mode:</Form.Label>
                    <Form.Check
                        type="checkbox"
                        id="random"
                        checked={random}
                        onChange={() => setRandom(!random)}
                    />
                </Col>

                <Col xs="auto" className="type-mode-toggle">
                    <Form.Group controlId="type-mode-toggle" className="mb-3">
                        <Form.Label>Select Type Mode:</Form.Label>
                        <Form.Select
                            value={TypeMode}
                            onChange={(e) => setTypeMode(e.target.value)}
                        >
                            <option value="Single">Single</option>
                            <option value="Dual">Dual</option>
                            {random && <option value="Pokemon">Pokemon</option>}
                        </Form.Select>
                    </Form.Group>
                </Col>

                {!random && TypeMode === "Single" && (
                    <Container className="single-type-select">
                        <Form.Group controlId="single-type-select" className="mb-3">
                            <Form.Label>Choose a Type</Form.Label>
                            <Form.Select
                                value={selectedSingleType}
                                onChange={handleTypeChange}
                            >
                                <option value="">--Select a Type--</option>
                                {availableTypes.map((type, index) => (
                                    <option key={index} value={type}>
                                        {type}
                                    </option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Container>
                )}

                {!random && TypeMode === "Dual" && (
                    <Container className="dual-type-select">
                        <Form.Group controlId="dual-type-select-1" className="mb-3">
                            <Form.Label>Choose Type 1</Form.Label>
                            <Form.Select
                                value={selectedDualType1}
                                onChange={handleTypeChange1}
                            >
                                <option value="">--Select a Type--</option>
                                {availableTypes.map((type, idx) => (
                                    <option key={idx} value={type}>
                                        {type}
                                    </option>
                                ))}
                            </Form.Select>
                        </Form.Group>

                        <Form.Group controlId="dual-type-select-2" className="mb-3">
                            <Form.Label>Choose Type 2</Form.Label>
                            <Form.Select
                                value={selectedDualType2}
                                onChange={handleTypeChange2}
                            >
                                <option value="">--Select a Type--</option>
                                {availableTypes.map((type, idx) => (
                                    <option key={idx} value={type}>
                                        {type}
                                    </option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Container>
                )}
            </Row>
            <Button
                variant="primary"
                className="submit-button-container"
                onClick={formHandleSubmit}
            >
                Start quiz
            </Button>
        </Container>
    );
};

export default DamageRelationsForm;