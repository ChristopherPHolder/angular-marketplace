import { defineInteraction } from '@marketplace/core/interactions/util';

export const applyingFilters = defineInteraction({
  name: 'applying-filters',
  choices: ['at-once', 'with-a-button', 'with-a-result-count'],
  standard: 'at-once',
});

export type ApplyingChoice = (typeof applyingFilters.choices)[number];
