import { defineInteraction } from '@marketplace/core/interactions/util';

export const openingMenus = defineInteraction({
  name: 'opening-menus',
  choices: ['click', 'hover', 'press-and-hold'],
  standard: 'click',
});

export type OpeningMenusChoice = (typeof openingMenus.choices)[number];

/** Nothing hovers on a phone. Holding works with a finger and with a mouse. */
export function choiceFor(
  screen: 'phone' | 'desktop',
  choice: OpeningMenusChoice,
): OpeningMenusChoice {
  return screen === 'phone' && choice === 'hover' ? 'click' : choice;
}

/** In milliseconds. */
export const MENU_TIMING = {
  /** So a menu doesn't open for a mouse on its way to something else. */
  open: 120,
  /** So it stays while the mouse crosses the gap between button and menu. */
  close: 300,
  hold: 500,
} as const;
