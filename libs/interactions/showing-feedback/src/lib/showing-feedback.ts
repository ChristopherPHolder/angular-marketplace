import { defineInteraction } from '@marketplace/core/interactions/util';

export const showingFeedback = defineInteraction({
  name: 'showing-feedback',
  choices: ['toast', 'inline', 'banner', 'dialog'],
  standard: 'toast',
});

export type FeedbackChoice = (typeof showingFeedback.choices)[number];

export interface Feedback {
  readonly text: string;
  readonly tone: 'success' | 'info' | 'warning' | 'error';
  /** Whether it offers something to do, such as "Undo" or "Try again". */
  readonly hasAction?: boolean;
}
