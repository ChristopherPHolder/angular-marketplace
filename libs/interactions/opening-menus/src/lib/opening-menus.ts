import { defineInteraction } from '@marketplace/core/interactions/util';

export const openingMenus = defineInteraction({
  name: 'opening-menus',
  choices: ['click', 'hover', 'press-and-hold'],
  standard: 'click',
});

export type OpeningMenusChoice = (typeof openingMenus.choices)[number];
