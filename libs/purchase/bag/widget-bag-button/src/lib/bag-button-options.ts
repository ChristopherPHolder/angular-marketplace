/** What a market can choose about this widget. */
export interface BagButtonOptions {
  readonly title: string;
}

export const BAG_BUTTON_DEFAULTS: BagButtonOptions = {
  title: 'Your bag',
};

/** Fills the gaps. */
export function readBagButtonOptions(
  options: Partial<BagButtonOptions> = {},
): BagButtonOptions {
  return { ...BAG_BUTTON_DEFAULTS, ...options };
}
