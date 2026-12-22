import { defineInteraction } from '@marketplace/core/interactions/util';

export const swipingACard = defineInteraction({
  name: 'swiping-a-card',
  choices: ['nothing', 'next-image', 'save-or-skip', 'show-actions'],
  standard: 'nothing',
});

export type SwipingChoice = (typeof swipingACard.choices)[number];
export type SwipeAction =
  | 'previous-image'
  | 'next-image'
  | 'skip'
  | 'save'
  | 'show-actions'
  | 'hide-actions';
