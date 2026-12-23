/** What a market can choose about this widget. */
export interface ErrorShareOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ERROR_SHARE_DEFAULTS: ErrorShareOptions = {
  title: 'Answers by status',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readErrorShareOptions(
  options: Partial<ErrorShareOptions> = {},
): ErrorShareOptions {
  const chosen = { ...ERROR_SHARE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
