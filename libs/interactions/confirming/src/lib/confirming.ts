import { defineInteraction } from '@marketplace/core/interactions/util';

export const confirming = defineInteraction({
  name: 'confirming',
  choices: ['ask-first', 'undo-afterwards', 'hold-to-confirm'],
  standard: 'ask-first',
});

export type ConfirmingChoice = (typeof confirming.choices)[number];
