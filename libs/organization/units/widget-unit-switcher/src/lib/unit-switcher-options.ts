/** What a market can choose about this widget. */
export interface UnitSwitcherOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNIT_SWITCHER_DEFAULTS: UnitSwitcherOptions = {
  title: 'Your units',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnitSwitcherOptions(
  options: Partial<UnitSwitcherOptions> = {},
): UnitSwitcherOptions {
  const chosen = { ...UNIT_SWITCHER_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
