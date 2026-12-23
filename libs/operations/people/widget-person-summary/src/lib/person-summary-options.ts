/** What a market can choose about this widget. */
export interface PersonSummaryOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PERSON_SUMMARY_DEFAULTS: PersonSummaryOptions = {
  title: 'New people',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPersonSummaryOptions(
  options: Partial<PersonSummaryOptions> = {},
): PersonSummaryOptions {
  const chosen = { ...PERSON_SUMMARY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
