/** What a market can choose about this widget. */
export interface MadeToOrderOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const MADE_TO_ORDER_DEFAULTS: MadeToOrderOptions = {
  title: 'Have it made for you',
  text: 'Give the measures in centimetres. The maker says what is possible.',
  submit: 'Ask the maker',
  thanks: 'The maker has your measures',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readMadeToOrderOptions(
  options: Partial<MadeToOrderOptions> = {},
): MadeToOrderOptions {
  return { ...MADE_TO_ORDER_DEFAULTS, ...options };
}
