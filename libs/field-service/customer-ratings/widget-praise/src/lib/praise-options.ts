/** What a market can choose about this widget. */
export interface PraiseOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PRAISE_DEFAULTS: PraiseOptions = {
  title: 'Praise',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPraiseOptions(
  options: Partial<PraiseOptions> = {},
): PraiseOptions {
  const chosen = { ...PRAISE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
