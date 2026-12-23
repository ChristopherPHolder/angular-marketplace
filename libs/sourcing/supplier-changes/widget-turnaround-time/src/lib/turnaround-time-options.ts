/** What a market can choose about this widget. */
export interface TurnaroundTimeOptions {
  readonly title: string;
  readonly waiting: number;
  readonly perDay: number;
}

export const TURNAROUND_TIME_DEFAULTS: TurnaroundTimeOptions = {
  title: 'Time to verify',
  waiting: 20,
  perDay: 5,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTurnaroundTimeOptions(
  options: Partial<TurnaroundTimeOptions> = {},
): TurnaroundTimeOptions {
  const chosen = { ...TURNAROUND_TIME_DEFAULTS, ...options };
  return {
    ...chosen,
    waiting: Math.min(500, Math.max(0, chosen.waiting)),
    perDay: Math.min(100, Math.max(1, chosen.perDay)),
  };
}
