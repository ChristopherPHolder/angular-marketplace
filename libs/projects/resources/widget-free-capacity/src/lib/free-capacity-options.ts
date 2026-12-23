/** What a market can choose about this widget. */
export interface FreeCapacityOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FREE_CAPACITY_DEFAULTS: FreeCapacityOptions = {
  title: 'Who we have',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFreeCapacityOptions(
  options: Partial<FreeCapacityOptions> = {},
): FreeCapacityOptions {
  const chosen = { ...FREE_CAPACITY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
