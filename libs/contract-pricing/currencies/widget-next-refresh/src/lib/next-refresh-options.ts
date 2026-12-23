/** What a market can choose about this widget. */
export interface NextRefreshOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_REFRESH_DEFAULTS: NextRefreshOptions = {
  title: 'Markets and currencies',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNextRefreshOptions(
  options: Partial<NextRefreshOptions> = {},
): NextRefreshOptions {
  const chosen = { ...NEXT_REFRESH_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
