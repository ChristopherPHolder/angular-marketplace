/** What a market can choose about this widget. */
export interface ClosingProgressOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CLOSING_PROGRESS_DEFAULTS: ClosingProgressOptions = {
  title: 'Closing the month',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readClosingProgressOptions(
  options: Partial<ClosingProgressOptions> = {},
): ClosingProgressOptions {
  return { ...CLOSING_PROGRESS_DEFAULTS, ...options };
}
