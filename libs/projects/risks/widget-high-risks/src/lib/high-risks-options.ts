/** What a market can choose about this widget. */
export interface HighRisksOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const HIGH_RISKS_DEFAULTS: HighRisksOptions = {
  title: 'High risks',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readHighRisksOptions(
  options: Partial<HighRisksOptions> = {},
): HighRisksOptions {
  const chosen = { ...HIGH_RISKS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
