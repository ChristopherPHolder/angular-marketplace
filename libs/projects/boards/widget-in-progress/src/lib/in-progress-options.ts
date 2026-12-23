/** What a market can choose about this widget. */
export interface InProgressOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const IN_PROGRESS_DEFAULTS: InProgressOptions = {
  title: 'In progress',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readInProgressOptions(
  options: Partial<InProgressOptions> = {},
): InProgressOptions {
  const chosen = { ...IN_PROGRESS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
