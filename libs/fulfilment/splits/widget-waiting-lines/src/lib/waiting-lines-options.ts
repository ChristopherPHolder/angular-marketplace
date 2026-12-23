/** What a market can choose about this widget. */
export interface WaitingLinesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WAITING_LINES_DEFAULTS: WaitingLinesOptions = {
  title: 'Waiting parcels',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWaitingLinesOptions(
  options: Partial<WaitingLinesOptions> = {},
): WaitingLinesOptions {
  const chosen = { ...WAITING_LINES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
