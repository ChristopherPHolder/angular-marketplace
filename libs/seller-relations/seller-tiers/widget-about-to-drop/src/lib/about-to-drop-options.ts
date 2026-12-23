/** What a market can choose about this widget. */
export interface AboutToDropOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ABOUT_TO_DROP_DEFAULTS: AboutToDropOptions = {
  title: 'About to drop',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAboutToDropOptions(
  options: Partial<AboutToDropOptions> = {},
): AboutToDropOptions {
  const chosen = { ...ABOUT_TO_DROP_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
