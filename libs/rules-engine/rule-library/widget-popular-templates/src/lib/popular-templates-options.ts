/** What a market can choose about this widget. */
export interface PopularTemplatesOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const POPULAR_TEMPLATES_DEFAULTS: PopularTemplatesOptions = {
  title: 'Popular templates',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readPopularTemplatesOptions(
  options: Partial<PopularTemplatesOptions> = {},
): PopularTemplatesOptions {
  return { ...POPULAR_TEMPLATES_DEFAULTS, ...options };
}
