/** What a market can choose about this widget. */
export interface TurnaroundOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const TURNAROUND_DEFAULTS: TurnaroundOptions = {
  title: 'Items checked',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readTurnaroundOptions(
  options: Partial<TurnaroundOptions> = {},
): TurnaroundOptions {
  return { ...TURNAROUND_DEFAULTS, ...options };
}
