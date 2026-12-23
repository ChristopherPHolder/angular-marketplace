/** What a market can choose about this widget. */
export interface DriverChangesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DRIVER_CHANGES_DEFAULTS: DriverChangesOptions = {
  title: 'Driver changes',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDriverChangesOptions(
  options: Partial<DriverChangesOptions> = {},
): DriverChangesOptions {
  const chosen = { ...DRIVER_CHANGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
