import {
  helpedAction,
  helpedState,
} from '@marketplace/listing/parts/data-access';

/** Answers `question.helped`. */
export const questionHelped = helpedAction('question');
export const questionHelpedState = helpedState('question');
