/** What a market can choose about this widget. */
export interface BannerOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const BANNER_DEFAULTS: BannerOptions = {
  title: 'Spring cleaning',
  text: 'List what you don’t need any more. Selling is free until the end of April.',
  link: 'Start selling',
  path: 'selling/editor/create-a-listing',
  canClose: true,
};

/** Fills the gaps. */
export function readBannerOptions(
  options: Partial<BannerOptions> = {},
): BannerOptions {
  return { ...BANNER_DEFAULTS, ...options };
}
