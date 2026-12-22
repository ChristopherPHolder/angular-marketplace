import { defineInteraction } from '@marketplace/core/interactions/util';

export const loadingMore = defineInteraction({
  name: 'loading-more',
  choices: ['pages', 'button', 'endless'],
  standard: 'button',
});

export type LoadingMoreChoice = (typeof loadingMore.choices)[number];
