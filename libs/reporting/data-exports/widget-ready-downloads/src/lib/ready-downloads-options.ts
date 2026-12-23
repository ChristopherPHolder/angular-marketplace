/** What a market can choose about this widget. */
export interface ReadyDownloadsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const READY_DOWNLOADS_DEFAULTS: ReadyDownloadsOptions = {
  title: 'Ready downloads',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readReadyDownloadsOptions(
  options: Partial<ReadyDownloadsOptions> = {},
): ReadyDownloadsOptions {
  const chosen = { ...READY_DOWNLOADS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
