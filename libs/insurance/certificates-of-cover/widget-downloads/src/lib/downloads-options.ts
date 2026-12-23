/** What a market can choose about this widget. */
export interface DownloadsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DOWNLOADS_DEFAULTS: DownloadsOptions = {
  title: 'Ready to download',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDownloadsOptions(
  options: Partial<DownloadsOptions> = {},
): DownloadsOptions {
  const chosen = { ...DOWNLOADS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
