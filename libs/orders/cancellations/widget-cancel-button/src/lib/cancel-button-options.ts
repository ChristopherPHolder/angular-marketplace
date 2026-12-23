/** What a market can choose about this widget. */
export interface CancelButtonOptions {
  readonly title: string;
  readonly text: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CANCEL_BUTTON_DEFAULTS: CancelButtonOptions = {
  title: 'Cancel this order',
  text: 'It hasn’t left yet, so you get all your money back.',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCancelButtonOptions(
  options: Partial<CancelButtonOptions> = {},
): CancelButtonOptions {
  return { ...CANCEL_BUTTON_DEFAULTS, ...options };
}
