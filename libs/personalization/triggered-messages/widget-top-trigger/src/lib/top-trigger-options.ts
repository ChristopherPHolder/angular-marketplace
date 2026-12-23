/** What a market can choose about this widget. */
export interface TopTriggerOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_TRIGGER_DEFAULTS: TopTriggerOptions = {
  title: 'Top triggers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTopTriggerOptions(
  options: Partial<TopTriggerOptions> = {},
): TopTriggerOptions {
  const chosen = { ...TOP_TRIGGER_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
