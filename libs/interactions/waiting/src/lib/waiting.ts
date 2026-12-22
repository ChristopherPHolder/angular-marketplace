import { defineInteraction } from '@marketplace/core/interactions/util';

export const waiting = defineInteraction({
  name: 'waiting',
  choices: ['skeleton', 'spinner', 'progress-bar', 'blurred-preview'],
  standard: 'skeleton',
});

export type WaitingChoice = (typeof waiting.choices)[number];
