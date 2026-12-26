/** What a market can choose about this widget. */
export interface DescriptionOptions {
  readonly title: string;
  /** How many to show before “Read on”. All of them with 0. */
  readonly lines: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DESCRIPTION_DEFAULTS: DescriptionOptions = {
  title: 'About this one',
  lines: 5,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDescriptionOptions(
  options: Partial<DescriptionOptions> = {},
): DescriptionOptions {
  const chosen = { ...DESCRIPTION_DEFAULTS, ...options };
  return {
    ...chosen,
    lines: chosen.lines === 0 ? 0 : Math.min(20, Math.max(2, chosen.lines)),
  };
}
