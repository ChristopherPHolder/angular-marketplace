/** What a market can choose about this widget. */
export interface OpenServiceOffersOptions {
  readonly title: string;
  /** No more than this many. The rest is behind the link. */
  readonly count: number;
}

export function readOpenServiceOffersOptions(
  options: Partial<OpenServiceOffersOptions> = {},
): OpenServiceOffersOptions {
  return { title: 'Waiting for your answer', count: 3, ...options };
}
