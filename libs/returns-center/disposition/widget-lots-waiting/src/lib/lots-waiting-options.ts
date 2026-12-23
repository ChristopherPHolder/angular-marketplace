/** What a market can choose about this widget. */
export interface LotsWaitingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LOTS_WAITING_DEFAULTS: LotsWaitingOptions = {
  title: 'Lots waiting',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLotsWaitingOptions(
  options: Partial<LotsWaitingOptions> = {},
): LotsWaitingOptions {
  const chosen = { ...LOTS_WAITING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
