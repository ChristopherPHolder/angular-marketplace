/** What a market can choose about this widget. */
export interface SavedAmountOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SAVED_AMOUNT_DEFAULTS: SavedAmountOptions = {
  title: 'Cases acted on',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readSavedAmountOptions(
  options: Partial<SavedAmountOptions> = {},
): SavedAmountOptions {
  return { ...SAVED_AMOUNT_DEFAULTS, ...options };
}
