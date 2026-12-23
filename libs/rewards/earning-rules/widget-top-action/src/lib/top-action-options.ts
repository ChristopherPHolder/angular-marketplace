/** What a market can choose about this widget. */
export interface TopActionOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_ACTION_DEFAULTS: TopActionOptions = {
  title: 'Strongest way to earn',
  link: 'Open the rule',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readTopActionOptions(
  options: Partial<TopActionOptions> = {},
): TopActionOptions {
  return { ...TOP_ACTION_DEFAULTS, ...options };
}
