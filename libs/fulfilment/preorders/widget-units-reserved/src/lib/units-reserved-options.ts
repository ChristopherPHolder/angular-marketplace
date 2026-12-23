/** What a market can choose about this widget. */
export interface UnitsReservedOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNITS_RESERVED_DEFAULTS: UnitsReservedOptions = {
  title: 'Preorders paid',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readUnitsReservedOptions(
  options: Partial<UnitsReservedOptions> = {},
): UnitsReservedOptions {
  return { ...UNITS_RESERVED_DEFAULTS, ...options };
}
