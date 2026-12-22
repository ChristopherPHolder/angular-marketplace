import { defineInteraction } from '@marketplace/core/interactions/util';

export const pointingAtACard = defineInteraction({
  name: 'pointing-at-a-card',
  choices: ['nothing', 'lift', 'second-image', 'play-video', 'show-buttons'],
  standard: 'nothing',
});

export type PointingChoice = (typeof pointingAtACard.choices)[number];
