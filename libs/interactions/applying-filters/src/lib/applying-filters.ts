import { defineInteraction } from '@marketplace/core/interactions/util';

export const applyingFilters = defineInteraction({
  name: 'applying-filters',
  choices: ['at-once', 'with-a-button', 'with-a-result-count'],
  standard: 'at-once',
});

export type ApplyingChoice = (typeof applyingFilters.choices)[number];

/**
 * On a phone the filters cover the results, so nobody would see that something
 * changed. A button with the number of results tells them.
 */
export function choiceFor(
  screen: 'phone' | 'desktop',
  choice: ApplyingChoice,
): ApplyingChoice {
  return screen === 'phone' && choice === 'at-once'
    ? 'with-a-result-count'
    : choice;
}
