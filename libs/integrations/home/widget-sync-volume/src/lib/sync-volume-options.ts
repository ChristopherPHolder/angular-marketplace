/** What a market can choose about this widget. */
export interface SyncVolumeOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SYNC_VOLUME_DEFAULTS: SyncVolumeOptions = {
  title: 'Sync volume',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSyncVolumeOptions(
  options: Partial<SyncVolumeOptions> = {},
): SyncVolumeOptions {
  const chosen = { ...SYNC_VOLUME_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
