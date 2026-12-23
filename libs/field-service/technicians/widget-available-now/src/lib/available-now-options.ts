/** What a market can choose about this widget. */
export interface AvailableNowOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AVAILABLE_NOW_DEFAULTS: AvailableNowOptions = {
  title: 'Available now',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAvailableNowOptions(
  options: Partial<AvailableNowOptions> = {},
): AvailableNowOptions {
  const chosen = { ...AVAILABLE_NOW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
