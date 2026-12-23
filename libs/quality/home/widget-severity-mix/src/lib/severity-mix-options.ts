/** What a market can choose about this widget. */
export interface SeverityMixOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SEVERITY_MIX_DEFAULTS: SeverityMixOptions = {
  title: 'Severity mix',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSeverityMixOptions(
  options: Partial<SeverityMixOptions> = {},
): SeverityMixOptions {
  const chosen = { ...SEVERITY_MIX_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
