/** What a market can choose about this widget. */
export interface PartsAvailableOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PARTS_AVAILABLE_DEFAULTS: PartsAvailableOptions = {
  title: 'Parts to be had',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPartsAvailableOptions(
  options: Partial<PartsAvailableOptions> = {},
): PartsAvailableOptions {
  const chosen = { ...PARTS_AVAILABLE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
