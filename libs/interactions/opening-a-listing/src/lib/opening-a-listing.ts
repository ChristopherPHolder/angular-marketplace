import { defineInteraction } from '@marketplace/core/interactions/util';

export const openingAListing = defineInteraction({
  name: 'opening-a-listing',
  choices: [
    'go-to-the-page',
    'quick-view',
    'side-panel',
    'expand-in-place',
    'new-tab',
  ],
  standard: 'go-to-the-page',
});

export type OpeningChoice = (typeof openingAListing.choices)[number];

/** The ways to open that stay on this page. The link itself does the others. */
export type OpenedHere = Exclude<OpeningChoice, 'go-to-the-page' | 'new-tab'>;
