/** What a market can choose about this widget. */
export interface ReferralBannerOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const REFERRAL_BANNER_DEFAULTS: ReferralBannerOptions = {
  title: 'Bring a friend',
  text: 'You both get credit once their first order arrives.',
  link: 'Invite somebody',
  path: 'account/referrals',
  canClose: true,
};

/** Fills the gaps. */
export function readReferralBannerOptions(
  options: Partial<ReferralBannerOptions> = {},
): ReferralBannerOptions {
  return { ...REFERRAL_BANNER_DEFAULTS, ...options };
}
