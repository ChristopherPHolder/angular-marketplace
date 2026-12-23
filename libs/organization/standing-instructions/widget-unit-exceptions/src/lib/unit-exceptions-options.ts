/** One line in the studio. */
export interface UnitExceptionsRecord {
  readonly name: string;
  readonly rule: string;
  readonly instead: string;
}

/** What a market can choose about this widget. */
export interface UnitExceptionsOptions {
  readonly title: string;
  readonly rows: readonly UnitExceptionsRecord[];
}

export const UNIT_EXCEPTIONS_DEFAULTS: UnitExceptionsOptions = {
  title: 'Exceptions by unit',
  rows: [
    {
      name: 'Workshop',
      rule: 'Delivery to the dock',
      instead: 'Deliveries go to hall 3',
    },
    {
      name: 'Office north',
      rule: 'Approval at 500',
      instead: 'Approval at 250',
    },
  ],
};

/** Fills the gaps. */
export function readUnitExceptionsOptions(
  options: Partial<UnitExceptionsOptions> = {},
): UnitExceptionsOptions {
  return { ...UNIT_EXCEPTIONS_DEFAULTS, ...options };
}
