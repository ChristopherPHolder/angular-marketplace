/** What a market can choose about this widget. */
export interface UnassignedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNASSIGNED_DEFAULTS: UnassignedOptions = {
  title: 'Waiting for a run',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnassignedOptions(
  options: Partial<UnassignedOptions> = {},
): UnassignedOptions {
  const chosen = { ...UNASSIGNED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
