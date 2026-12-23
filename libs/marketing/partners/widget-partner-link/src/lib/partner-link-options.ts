/** What a market can choose about this widget. */
export interface PartnerLinkOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const PARTNER_LINK_DEFAULTS: PartnerLinkOptions = {
  title: 'Partner of the moment',
  link: 'Open partner of the moment',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readPartnerLinkOptions(
  options: Partial<PartnerLinkOptions> = {},
): PartnerLinkOptions {
  return { ...PARTNER_LINK_DEFAULTS, ...options };
}
