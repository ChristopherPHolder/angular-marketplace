import { defineInteraction } from '@marketplace/core/interactions/util';

export const showingFeedback = defineInteraction({
  name: 'showing-feedback',
  choices: ['toast', 'inline', 'banner', 'dialog'],
  standard: 'toast',
});

export type FeedbackChoice = (typeof showingFeedback.choices)[number];
export type FeedbackTone = 'success' | 'info' | 'warning' | 'error';

export interface Feedback {
  readonly text: string;
  readonly tone: FeedbackTone;
  /** Whether it offers something to do, such as "Undo" or "Try again". */
  readonly hasAction?: boolean;
  /** Whether there is a place for it, such as below the field it is about. */
  readonly hasPlace?: boolean;
}

export interface FeedbackPlan {
  readonly place: FeedbackChoice;
  /** `alert` interrupts what a screen reader is saying, `status` waits. */
  readonly role: 'alert' | 'status' | 'alertdialog';
  /** In milliseconds. `undefined` stays until somebody closes it. */
  readonly closesAfter?: number;
}

/**
 * How to show one message, starting from what the market chose. Good news never
 * needs a dialog, and bad news never disappears before it was read.
 */
export function planFeedback(
  choice: FeedbackChoice,
  feedback: Feedback,
): FeedbackPlan {
  const place = placeOf(choice, feedback);
  const isUrgent = feedback.tone === 'error' || feedback.tone === 'warning';
  const canClose = place === 'toast' && !isUrgent;
  return {
    place,
    role: place === 'dialog' ? 'alertdialog' : isUrgent ? 'alert' : 'status',
    ...(canClose && { closesAfter: readingTime(feedback) }),
  };
}

function placeOf(
  choice: FeedbackChoice,
  { tone, hasPlace }: Feedback,
): FeedbackChoice {
  if (choice === 'inline' && !hasPlace) return 'toast';
  const isNews = tone === 'success' || tone === 'info';
  return choice === 'dialog' && isNews ? 'toast' : choice;
}

/** Slow readers manage about 12 characters a second. Finding a button takes longer. */
function readingTime({ text, hasAction }: Feedback): number {
  const time = 2000 + (text.length / 12) * 1000;
  return Math.round(Math.max(time, hasAction ? 8000 : 4000));
}
