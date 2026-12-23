/** What a market can choose about this widget. */
export interface QuickOrderOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
}

export const QUICK_ORDER_DEFAULTS: QuickOrderOptions = {
  title: 'Quick order',
  text: 'Type the number of an item and how many you need.',
  submit: 'Add to the bag',
  thanks: 'It is in your bag',
};

/** Fills the gaps. */
export function readQuickOrderOptions(
  options: Partial<QuickOrderOptions> = {},
): QuickOrderOptions {
  return { ...QUICK_ORDER_DEFAULTS, ...options };
}
