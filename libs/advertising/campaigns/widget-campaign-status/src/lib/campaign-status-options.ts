/** What a market can choose about this widget. */
export interface CampaignStatusOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CAMPAIGN_STATUS_DEFAULTS: CampaignStatusOptions = {
  title: 'Your campaign',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCampaignStatusOptions(
  options: Partial<CampaignStatusOptions> = {},
): CampaignStatusOptions {
  return { ...CAMPAIGN_STATUS_DEFAULTS, ...options };
}
