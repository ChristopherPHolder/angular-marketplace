/** What a market can choose about this widget. */
export interface AgeCheckOptions {
  readonly title: string;
  readonly text: string;
  readonly age: number;
  readonly elsewhere: string;
}

export const AGE_CHECK_DEFAULTS: AgeCheckOptions = {
  title: 'How old are you?',
  text: 'Some of what we sell is only for adults.',
  age: 18,
  elsewhere: '',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAgeCheckOptions(
  options: Partial<AgeCheckOptions> = {},
): AgeCheckOptions {
  const chosen = { ...AGE_CHECK_DEFAULTS, ...options };
  return {
    ...chosen,
    age: Math.min(25, Math.max(12, chosen.age)),
  };
}
