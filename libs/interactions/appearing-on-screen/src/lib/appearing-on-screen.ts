import { defineInteraction } from '@marketplace/core/interactions/util';

export const appearingOnScreen = defineInteraction({
  name: 'appearing-on-screen',
  choices: ['nothing', 'fade', 'slide', 'scale', 'one-after-another'],
  standard: 'nothing',
});

export type AppearingChoice = (typeof appearingOnScreen.choices)[number];
