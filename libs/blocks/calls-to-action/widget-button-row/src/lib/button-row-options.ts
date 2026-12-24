/** A button, and the page of the market or the address it leads to. */
export interface RowButton {
  readonly label: string;
  readonly link: string;
  /** Behind the words, such as `plus`. */
  readonly icon?: string;
}

/** What a market can choose about this widget. */
export interface ButtonRowOptions {
  readonly title: string;
  readonly text: string;
  readonly buttons: readonly RowButton[];
}

export const BUTTON_ROW_DEFAULTS: ButtonRowOptions = {
  title: 'Where to next?',
  text: '',
  buttons: [
    {
      label: 'Look around',
      link: 'search/results',
    },
    {
      label: 'See what you saved',
      link: 'discovery/saved',
    },
    {
      label: 'Get help',
      link: 'communication/help',
    },
  ],
};

/** Fills the gaps. */
export function readButtonRowOptions(
  options: Partial<ButtonRowOptions> = {},
): ButtonRowOptions {
  return { ...BUTTON_ROW_DEFAULTS, ...options };
}
