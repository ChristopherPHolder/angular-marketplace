/** What a market can choose about this widget. */
export interface ThemesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const THEMES_DEFAULTS: ThemesOptions = {
  title: 'Lessons by topic',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readThemesOptions(
  options: Partial<ThemesOptions> = {},
): ThemesOptions {
  const chosen = { ...THEMES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
