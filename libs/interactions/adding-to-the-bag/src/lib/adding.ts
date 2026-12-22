import { defineInteraction } from '@marketplace/core/interactions/util';

export const addingToTheBag = defineInteraction({
  name: 'adding-to-the-bag',
  choices: [
    'message',
    'open-the-bag',
    'fly-to-the-bag',
    'go-to-checkout',
    'count-on-the-button',
  ],
  standard: 'message',
});

export type AddingChoice = (typeof addingToTheBag.choices)[number];

/**
 * What is left to do after something was added. People who can't see the screen
 * need to hear about it in every case, so announce it with each of these.
 */
export type AddingResponse =
  | 'show-message'
  | 'open-bag'
  | 'go-to-checkout'
  | 'announce-only';

/** @param flew Whether the picture could fly. If not, a message takes its place. */
export function responseTo(
  choice: AddingChoice,
  flew: boolean,
): AddingResponse {
  switch (choice) {
    case 'message':
      return 'show-message';
    case 'open-the-bag':
      return 'open-bag';
    case 'go-to-checkout':
      return 'go-to-checkout';
    case 'fly-to-the-bag':
      return flew ? 'announce-only' : 'show-message';
    case 'count-on-the-button':
      return 'announce-only';
  }
}

/** Fits on a small badge. Empty for nothing, so there is no badge with a 0. */
export function countLabel(quantity: number): string {
  if (quantity < 1) return '';
  return quantity > 99 ? '99+' : String(quantity);
}
