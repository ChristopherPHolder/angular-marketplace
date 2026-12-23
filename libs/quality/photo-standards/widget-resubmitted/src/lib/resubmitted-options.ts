/** What a market can choose about this widget. */
export interface ResubmittedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RESUBMITTED_DEFAULTS: ResubmittedOptions = {
  title: 'Being processed',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readResubmittedOptions(
  options: Partial<ResubmittedOptions> = {},
): ResubmittedOptions {
  const chosen = { ...RESUBMITTED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
