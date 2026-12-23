/** What a market can choose about this widget. */
export interface AllocationGapOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ALLOCATION_GAP_DEFAULTS: AllocationGapOptions = {
  title: 'Allocation gaps',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAllocationGapOptions(
  options: Partial<AllocationGapOptions> = {},
): AllocationGapOptions {
  const chosen = { ...ALLOCATION_GAP_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
