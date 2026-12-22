/** What a market can choose about this widget. */
export interface BoughtTogetherOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BOUGHT_TOGETHER_DEFAULTS: BoughtTogetherOptions = {
  title: 'Often bought together',
  count: 2,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBoughtTogetherOptions(
  options: Partial<BoughtTogetherOptions> = {},
): BoughtTogetherOptions {
  const chosen = { ...BOUGHT_TOGETHER_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(5, Math.max(1, chosen.count)),
  };
}
