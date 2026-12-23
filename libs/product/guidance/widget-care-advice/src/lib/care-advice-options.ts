/** What a market can choose about this widget. */
export interface CareAdviceOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CARE_ADVICE_DEFAULTS: CareAdviceOptions = {
  title: 'Look after it',
  attribute: 'care-advice',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readCareAdviceOptions(
  options: Partial<CareAdviceOptions> = {},
): CareAdviceOptions {
  return { ...CARE_ADVICE_DEFAULTS, ...options };
}
