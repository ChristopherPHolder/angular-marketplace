/** What a market can choose about this widget. */
export interface CampaignSplitOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CAMPAIGN_SPLIT_DEFAULTS: CampaignSplitOptions = {
  title: 'Campaigns by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCampaignSplitOptions(
  options: Partial<CampaignSplitOptions> = {},
): CampaignSplitOptions {
  const chosen = { ...CAMPAIGN_SPLIT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
