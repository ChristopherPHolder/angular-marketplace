/** What a market can choose about this widget. */
export interface CycleStatusOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CYCLE_STATUS_DEFAULTS: CycleStatusOptions = {
  title: 'Billing cycle',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCycleStatusOptions(
  options: Partial<CycleStatusOptions> = {},
): CycleStatusOptions {
  return { ...CYCLE_STATUS_DEFAULTS, ...options };
}
