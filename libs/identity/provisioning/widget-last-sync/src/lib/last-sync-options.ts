/** What a market can choose about this widget. */
export interface LastSyncOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LAST_SYNC_DEFAULTS: LastSyncOptions = {
  title: 'Last syncs',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLastSyncOptions(
  options: Partial<LastSyncOptions> = {},
): LastSyncOptions {
  const chosen = { ...LAST_SYNC_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
