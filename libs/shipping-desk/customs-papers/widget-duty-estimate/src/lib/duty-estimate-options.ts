/** What a market can choose about this widget. */
export interface DutyEstimateOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DUTY_ESTIMATE_DEFAULTS: DutyEstimateOptions = {
  title: 'Estimated duty',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDutyEstimateOptions(
  options: Partial<DutyEstimateOptions> = {},
): DutyEstimateOptions {
  const chosen = { ...DUTY_ESTIMATE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
