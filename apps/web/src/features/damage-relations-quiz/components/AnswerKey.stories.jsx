/** @file Compare a partially completed Charizard round with an unanswered single-type round. */
import AnswerKey from './AnswerKey.jsx';
import { charizard, defenderTypes, partialBoard } from '../../../../.storybook/quiz-examples.jsx';
import { action } from 'storybook/actions';
import { defaultResponseState } from '../logic/quiz-defaults.js';

export default {
    title: 'Damage Relations Quiz/AnswerKey',
    component: AnswerKey,
};

export const PartiallyCorrect = {
    args: { board: partialBoard, defenderTypes, pokemonName: charizard.name, onNewRound: action('New round') },
};

export const Unanswered = {
    args: { board: defaultResponseState, defenderTypes: ['Fire'], onNewRound: action('New round') },
};
