/** What a market can choose about this widget. */
export interface DuplicateRiskOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DUPLICATE_RISK_DEFAULTS: DuplicateRiskOptions = {
  title: 'Risk of doubles',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDuplicateRiskOptions(
  options: Partial<DuplicateRiskOptions> = {},
): DuplicateRiskOptions {
  const chosen = { ...DUPLICATE_RISK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
