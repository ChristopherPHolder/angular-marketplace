/** What a market can choose about this widget. */
export interface PreferredChoiceOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PREFERRED_CHOICE_DEFAULTS: PreferredChoiceOptions = {
  title: 'Preferred catalogs',
  count: 4,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPreferredChoiceOptions(
  options: Partial<PreferredChoiceOptions> = {},
): PreferredChoiceOptions {
  const chosen = { ...PREFERRED_CHOICE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
