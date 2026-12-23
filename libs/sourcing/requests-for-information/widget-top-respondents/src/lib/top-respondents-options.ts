/** What a market can choose about this widget. */
export interface TopRespondentsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_RESPONDENTS_DEFAULTS: TopRespondentsOptions = {
  title: 'Suppliers who answer well',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTopRespondentsOptions(
  options: Partial<TopRespondentsOptions> = {},
): TopRespondentsOptions {
  const chosen = { ...TOP_RESPONDENTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
