import { defineInteraction } from '@marketplace/core/interactions/util';

export const searching = defineInteraction({
  name: 'searching',
  choices: ['as-you-type', 'on-enter', 'full-screen'],
  standard: 'as-you-type',
});

export type SearchingChoice = (typeof searching.choices)[number];
