/** An ad the market sold by itself, for somebody who has nothing for sale here. */
export interface BookedAd {
  readonly advertiser: string;
  readonly title: string;
  readonly text: string;
  /** On the market's own server. */
  readonly picture: string;
  /** Where it leads: always `https`. */
  readonly address: string;
}

/** What a market can choose about this widget. */
export interface DisplayAdOptions {
  readonly placement: 'home' | 'search-results' | 'listing-page';
  readonly position: number;
  readonly size: 'wide' | 'box' | 'tall';
  readonly label: string;
  /** These come before campaigns. */
  readonly booked: readonly BookedAd[];
  /** What stands there while nobody advertises. Nothing does without a title. */
  readonly offerTitle: string;
  readonly offerText: string;
  readonly offerLabel: string;
  readonly offerLink: string;
  /** Beside the offer, on the market's own server. */
  readonly offerPicture: string;
}

export const DISPLAY_AD_DEFAULTS: DisplayAdOptions = {
  placement: 'home',
  position: 1,
  size: 'wide',
  label: 'Have a look',
  booked: [],
  offerTitle: '',
  offerText: '',
  offerLabel: 'Advertise here',
  offerLink: 'company-site/contact',
  offerPicture: '',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDisplayAdOptions(
  options: Partial<DisplayAdOptions> = {},
): DisplayAdOptions {
  const chosen = { ...DISPLAY_AD_DEFAULTS, ...options };
  return {
    ...chosen,
    position: Math.min(12, Math.max(1, chosen.position)),
  };
}
