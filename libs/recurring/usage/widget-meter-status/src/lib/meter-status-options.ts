/** What a market can choose about this widget. */
export interface MeterStatusOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const METER_STATUS_DEFAULTS: MeterStatusOptions = {
  title: 'Meters by group',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMeterStatusOptions(
  options: Partial<MeterStatusOptions> = {},
): MeterStatusOptions {
  const chosen = { ...METER_STATUS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
