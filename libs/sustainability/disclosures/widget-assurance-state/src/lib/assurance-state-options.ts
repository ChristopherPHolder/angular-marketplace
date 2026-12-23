/** What a market can choose about this widget. */
export interface AssuranceStateOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ASSURANCE_STATE_DEFAULTS: AssuranceStateOptions = {
  title: 'Disclosures by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAssuranceStateOptions(
  options: Partial<AssuranceStateOptions> = {},
): AssuranceStateOptions {
  const chosen = { ...ASSURANCE_STATE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
