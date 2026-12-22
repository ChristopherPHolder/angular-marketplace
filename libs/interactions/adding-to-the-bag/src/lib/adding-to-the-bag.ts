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

/** What is left to do for the app after something was added. */
export type AddingResponse =
  | 'show-message'
  | 'open-bag'
  | 'go-to-checkout'
  /** People saw it, but those who can't see the screen need to hear it. */
  | 'announce';
