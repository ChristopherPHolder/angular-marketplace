/** What a market can choose about this widget. */
export interface TopItemOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_ITEM_DEFAULTS: TopItemOptions = {
  title: 'Largest recent order',
  link: 'Open the order',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readTopItemOptions(
  options: Partial<TopItemOptions> = {},
): TopItemOptions {
  return { ...TOP_ITEM_DEFAULTS, ...options };
}
