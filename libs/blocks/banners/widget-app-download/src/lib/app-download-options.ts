/** What a market can choose about this widget. */
export interface AppDownloadOptions {
  readonly title: string;
  readonly text: string;
  readonly apple: string;
  readonly android: string;
  readonly code: string;
}

export const APP_DOWNLOAD_DEFAULTS: AppDownloadOptions = {
  title: 'Take the market with you',
  text: 'Everything you saved, and a message as soon as somebody answers.',
  apple: 'https://example.com/app/ios',
  android: 'https://example.com/app/android',
  code: 'https://example.com/app',
};

/** Fills the gaps. */
export function readAppDownloadOptions(
  options: Partial<AppDownloadOptions> = {},
): AppDownloadOptions {
  return { ...APP_DOWNLOAD_DEFAULTS, ...options };
}
