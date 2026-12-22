/** What a market can choose about this widget. */
export interface WantedCardOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
}

export const WANTED_CARD_DEFAULTS: WantedCardOptions = {
  title: 'Can’t find it? Let it find you',
  text: 'Write what you are after. Sellers who have it get in touch, and you decide.',
  submit: 'Post it',
  thanks: 'It is up. Sellers can answer from now on',
};

/** Fills the gaps. */
export function readWantedCardOptions(
  options: Partial<WantedCardOptions> = {},
): WantedCardOptions {
  return { ...WANTED_CARD_DEFAULTS, ...options };
}
