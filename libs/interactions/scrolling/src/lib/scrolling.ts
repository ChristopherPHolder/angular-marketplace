import { defineInteraction } from '@marketplace/core/interactions/util';

export const scrolling = defineInteraction({
  name: 'scrolling',
  choices: [
    'normal',
    'snap',
    'pinned-sections',
    'shrinking-header',
    'hide-header-on-the-way-down',
  ],
  standard: 'normal',
});

export type ScrollingChoice = (typeof scrolling.choices)[number];
export type HeaderState = 'full' | 'small' | 'hidden';

/** Pinned sections need a screen that fits a whole one, which a phone rarely is. */
export function choiceFor(
  screen: 'phone' | 'desktop',
  choice: ScrollingChoice,
): ScrollingChoice {
  return screen === 'phone' && choice === 'pinned-sections' ? 'normal' : choice;
}

/** Up to here the header is part of the top of the page. In pixels. */
const TOP = 80;
/** Fingers tremble, and pages bounce at their ends. */
const NOISE = 8;

/**
 * How the header should be after scrolling. `undefined` means the movement was
 * too small to tell, so remember `from` and wait for more.
 */
export function headerAfter(
  choice: ScrollingChoice,
  from: number,
  to: number,
): HeaderState | undefined {
  if (choice === 'shrinking-header') return to > TOP ? 'small' : 'full';
  if (choice !== 'hide-header-on-the-way-down' || to <= TOP) return 'full';
  if (Math.abs(to - from) < NOISE) return undefined;
  return to > from ? 'hidden' : 'full';
}
