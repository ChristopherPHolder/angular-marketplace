/** What a market can choose about this widget. */
export interface TopTemplatesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_TEMPLATES_DEFAULTS: TopTemplatesOptions = {
  title: 'Recent offers from templates',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTopTemplatesOptions(
  options: Partial<TopTemplatesOptions> = {},
): TopTemplatesOptions {
  const chosen = { ...TOP_TEMPLATES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
