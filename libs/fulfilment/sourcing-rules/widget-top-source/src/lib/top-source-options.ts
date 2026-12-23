/** What a market can choose about this widget. */
export interface TopSourceOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_SOURCE_DEFAULTS: TopSourceOptions = {
  title: 'Largest sources',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readTopSourceOptions(
  options: Partial<TopSourceOptions> = {},
): TopSourceOptions {
  return { ...TOP_SOURCE_DEFAULTS, ...options };
}
