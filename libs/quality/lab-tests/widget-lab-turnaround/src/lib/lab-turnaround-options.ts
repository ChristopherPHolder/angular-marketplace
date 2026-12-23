/** What a market can choose about this widget. */
export interface LabTurnaroundOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LAB_TURNAROUND_DEFAULTS: LabTurnaroundOptions = {
  title: 'Tests by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLabTurnaroundOptions(
  options: Partial<LabTurnaroundOptions> = {},
): LabTurnaroundOptions {
  const chosen = { ...LAB_TURNAROUND_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
