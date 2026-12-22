/** What a market can choose about this widget. */
export interface LatestOrderOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const LATEST_ORDER_DEFAULTS: LatestOrderOptions = {
  title: 'Your last order',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readLatestOrderOptions(
  options: Partial<LatestOrderOptions> = {},
): LatestOrderOptions {
  return { ...LATEST_ORDER_DEFAULTS, ...options };
}
