import { defineInteraction } from '@marketplace/core/interactions/util';
import { uniqueBy } from '@marketplace/toolkit/collections';

export const loadingMore = defineInteraction({
  name: 'loading-more',
  choices: ['pages', 'button', 'endless'],
  standard: 'button',
});

export type LoadingMoreChoice = (typeof loadingMore.choices)[number];

/**
 * What to show once another page has arrived. New listings push old ones to the
 * next page while somebody reads, so the same one can come twice.
 */
export function addPage<Item extends { readonly id: string }>(
  choice: LoadingMoreChoice,
  shown: readonly Item[],
  page: readonly Item[],
): Item[] {
  return choice === 'pages'
    ? [...page]
    : uniqueBy([...shown, ...page], ({ id }) => id);
}
