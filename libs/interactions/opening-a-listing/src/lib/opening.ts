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

/** What to do now. For `new-tab` that is nothing: the browser follows the link. */
export type Opening =
  | 'navigate'
  | 'quick-view'
  | 'side-panel'
  | 'expand'
  | 'new-tab';

/** The keys that make a browser open a link somewhere else. */
export type ClickKeys = Pick<
  MouseEvent,
  'button' | 'ctrlKey' | 'metaKey' | 'shiftKey' | 'altKey'
>;

const OPENINGS: Readonly<Record<OpeningChoice, Opening>> = {
  'go-to-the-page': 'navigate',
  'quick-view': 'quick-view',
  'side-panel': 'side-panel',
  'expand-in-place': 'expand',
  'new-tab': 'new-tab',
};

/** A side panel on a phone covers the whole page, so it can as well be the page. */
export function choiceFor(
  screen: 'phone' | 'desktop',
  choice: OpeningChoice,
): OpeningChoice {
  return screen === 'phone' && choice === 'side-panel'
    ? 'go-to-the-page'
    : choice;
}

/**
 * People who hold ctrl or cmd, or use the middle button, want a new tab.
 * That is stronger than anything a market chose.
 */
export function openingOf(choice: OpeningChoice, click: ClickKeys): Opening {
  const wantsElsewhere =
    click.button > 0 ||
    click.ctrlKey ||
    click.metaKey ||
    click.shiftKey ||
    click.altKey;
  return wantsElsewhere ? 'new-tab' : OPENINGS[choice];
}
