/** What a market can choose about this widget. */
export interface SlotsEmptyOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SLOTS_EMPTY_DEFAULTS: SlotsEmptyOptions = {
  title: 'Slots to fill',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSlotsEmptyOptions(
  options: Partial<SlotsEmptyOptions> = {},
): SlotsEmptyOptions {
  const chosen = { ...SLOTS_EMPTY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
