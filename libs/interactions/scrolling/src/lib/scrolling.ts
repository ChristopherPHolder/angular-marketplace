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
