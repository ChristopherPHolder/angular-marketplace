/** What a market can choose about this widget. */
export interface BroadcastStatusOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BROADCAST_STATUS_DEFAULTS: BroadcastStatusOptions = {
  title: 'Latest broadcasts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBroadcastStatusOptions(
  options: Partial<BroadcastStatusOptions> = {},
): BroadcastStatusOptions {
  const chosen = { ...BROADCAST_STATUS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
