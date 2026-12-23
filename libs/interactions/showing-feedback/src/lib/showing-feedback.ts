import { defineInteraction } from '@marketplace/core/interactions/util';

/** What belongs to a field is always shown there. This is about everything else. */
export const showingFeedback = defineInteraction({
  name: 'showing-feedback',
  choices: ['toast', 'banner', 'dialog'],
  standard: 'toast',
});

export type FeedbackChoice = (typeof showingFeedback.choices)[number];

export interface Feedback {
  readonly text: string;
  readonly tone?: 'neutral' | 'success' | 'warning' | 'danger';
  /** Something to do about it, such as "Undo" or "Try again". */
  readonly action?: unknown;
}

/** Where a message goes. Good news neither interrupts nor stays. */
export function placeOf(
  { tone }: Feedback,
  choice: FeedbackChoice,
): FeedbackChoice {
  return isBad(tone) ? choice : 'toast';
}

/**
 * How long a toast stays, in milliseconds. Bad news stays until it is closed: 0.
 * Slow readers manage about 12 characters a second, and finding a button takes longer.
 */
export function readingTime({ text, tone, action }: Feedback): number {
  if (isBad(tone)) return 0;
  const time = 2000 + (text.length / 12) * 1000;
  return Math.round(Math.max(time, action ? 8000 : 4000));
}

const isBad = (tone: Feedback['tone']) =>
  tone === 'warning' || tone === 'danger';
