import { defineInteraction } from '@marketplace/core/interactions/util';

export const confirming = defineInteraction({
  name: 'confirming',
  choices: ['ask-first', 'undo-afterwards', 'hold-to-confirm'],
  standard: 'ask-first',
});

export type ConfirmingChoice = (typeof confirming.choices)[number];

/**
 * An undo needs something to go back to. Where there is nothing, such as after
 * a payment, asking first is the only honest choice.
 */
export function safeChoice(
  choice: ConfirmingChoice,
  canBeUndone: boolean,
): ConfirmingChoice {
  return choice === 'undo-afterwards' && !canBeUndone ? 'ask-first' : choice;
}

/** How long to hold, in milliseconds. Long enough to not happen by accident. */
export const HOLD_TIME = 1200;
