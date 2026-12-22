/** What a market can choose about this widget. */
export interface DescriptionOptions {
  readonly title: string;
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
    lines: Math.min(20, Math.max(2, chosen.lines)),
  };
}
