/** What a market can choose about this widget. */
export interface ReserveChangeOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RESERVE_CHANGE_DEFAULTS: ReserveChangeOptions = {
  title: 'Change of reserves',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readReserveChangeOptions(
  options: Partial<ReserveChangeOptions> = {},
): ReserveChangeOptions {
  const chosen = { ...RESERVE_CHANGE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
