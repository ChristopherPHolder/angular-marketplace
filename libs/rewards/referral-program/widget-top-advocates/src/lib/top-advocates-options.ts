/** What a market can choose about this widget. */
export interface TopAdvocatesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_ADVOCATES_DEFAULTS: TopAdvocatesOptions = {
  title: 'Top advocates',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTopAdvocatesOptions(
  options: Partial<TopAdvocatesOptions> = {},
): TopAdvocatesOptions {
  const chosen = { ...TOP_ADVOCATES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
