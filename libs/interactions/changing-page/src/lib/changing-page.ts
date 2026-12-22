import { defineInteraction } from '@marketplace/core/interactions/util';

export const changingPage = defineInteraction({
  name: 'changing-page',
  choices: ['nothing', 'fade', 'slide', 'picture-grows-into-the-next-page'],
  standard: 'nothing',
});

export type ChangingPageChoice = (typeof changingPage.choices)[number];
