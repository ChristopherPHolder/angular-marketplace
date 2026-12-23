/** What a market can choose about this widget. */
export interface AgreementsThatEndSoonOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AGREEMENTS_THAT_END_SOON_DEFAULTS: AgreementsThatEndSoonOptions = {
  title: 'Agreements that end soon',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAgreementsThatEndSoonOptions(
  options: Partial<AgreementsThatEndSoonOptions> = {},
): AgreementsThatEndSoonOptions {
  const chosen = { ...AGREEMENTS_THAT_END_SOON_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
