/** What a market can choose about this widget. */
export interface SupportAccessBannerOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const SUPPORT_ACCESS_BANNER_DEFAULTS: SupportAccessBannerOptions = {
  title: 'Support is looking',
  text: 'Somebody from support can see your account while they help you.',
  link: 'What support can see',
  path: 'operations/support-access',
  canClose: true,
};

/** Fills the gaps. */
export function readSupportAccessBannerOptions(
  options: Partial<SupportAccessBannerOptions> = {},
): SupportAccessBannerOptions {
  return { ...SUPPORT_ACCESS_BANNER_DEFAULTS, ...options };
}
