import { defineInteraction } from '@marketplace/core/interactions/util';

export const waiting = defineInteraction({
  name: 'waiting',
  choices: ['skeleton', 'spinner', 'progress-bar', 'blurred-preview'],
  standard: 'skeleton',
});

export type WaitingChoice = (typeof waiting.choices)[number];

export interface WaitingFor {
  /** Whether we know what the result will look like, so its shape can be drawn. */
  readonly hasShape: boolean;
  /** Whether there is a tiny version of the picture to blur. */
  readonly hasPreview?: boolean;
}

/**
 * What can be shown here, starting from what the market chose. Only pictures
 * have a preview, and a button that saves has no shape to draw.
 */
export function indicatorFor(
  choice: WaitingChoice,
  { hasShape, hasPreview = false }: WaitingFor,
): WaitingChoice {
  if (choice === 'blurred-preview' && !hasPreview) {
    return hasShape ? 'skeleton' : 'spinner';
  }
  return choice === 'skeleton' && !hasShape ? 'spinner' : choice;
}

/**
 * A progress bar for something that doesn't say how far it is. It is quick at
 * first, slows down, and never claims to be done: from 0 to 0.95.
 *
 * @param usual How long this takes most of the time, in milliseconds
 */
export function estimateProgress(elapsed: number, usual: number): number {
  return 0.95 * (1 - Math.exp((-2 * Math.max(0, elapsed)) / usual));
}
