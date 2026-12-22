/** What a market can choose about this widget. */
export interface DownloadCardOptions {
  readonly title: string;
  readonly text: string;
  readonly label: string;
  readonly file: string;
  readonly kind: string;
  readonly size: string;
}

export const DOWNLOAD_CARD_DEFAULTS: DownloadCardOptions = {
  title: 'Take it with you',
  text: 'A few pages to read later, or to print.',
  label: 'Download',
  file: '/demo/manual.pdf',
  kind: 'PDF',
  size: '',
};

/** Fills the gaps. */
export function readDownloadCardOptions(
  options: Partial<DownloadCardOptions> = {},
): DownloadCardOptions {
  return { ...DOWNLOAD_CARD_DEFAULTS, ...options };
}
