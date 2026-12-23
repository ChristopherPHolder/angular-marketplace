/** What a market can choose about this widget. */
export interface SubstitutesOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SUBSTITUTES_DEFAULTS: SubstitutesOptions = {
  title: 'Instead of this one',
  attribute: 'substitutes',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readSubstitutesOptions(
  options: Partial<SubstitutesOptions> = {},
): SubstitutesOptions {
  return { ...SUBSTITUTES_DEFAULTS, ...options };
}
