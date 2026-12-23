/** What a market can choose about this widget. */
export interface BorderlineCasesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BORDERLINE_CASES_DEFAULTS: BorderlineCasesOptions = {
  title: 'Borderline cases',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBorderlineCasesOptions(
  options: Partial<BorderlineCasesOptions> = {},
): BorderlineCasesOptions {
  const chosen = { ...BORDERLINE_CASES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
