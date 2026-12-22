/** What a market can choose about this widget. */
export interface DrawAnAreaOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DRAW_AN_AREA_DEFAULTS: DrawAnAreaOptions = {
  title: 'Look where you want to be',
  count: 12,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDrawAnAreaOptions(
  options: Partial<DrawAnAreaOptions> = {},
): DrawAnAreaOptions {
  const chosen = { ...DRAW_AN_AREA_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(50, Math.max(1, chosen.count)),
  };
}
