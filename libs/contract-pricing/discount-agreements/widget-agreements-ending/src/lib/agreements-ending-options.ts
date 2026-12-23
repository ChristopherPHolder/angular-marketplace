/** What a market can choose about this widget. */
export interface AgreementsEndingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AGREEMENTS_ENDING_DEFAULTS: AgreementsEndingOptions = {
  title: 'Agreements that end',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAgreementsEndingOptions(
  options: Partial<AgreementsEndingOptions> = {},
): AgreementsEndingOptions {
  const chosen = { ...AGREEMENTS_ENDING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
