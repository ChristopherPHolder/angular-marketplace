/** What a market can choose about this widget. */
export interface CampaignResultOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CAMPAIGN_RESULT_DEFAULTS: CampaignResultOptions = {
  title: 'Spend by channel',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCampaignResultOptions(
  options: Partial<CampaignResultOptions> = {},
): CampaignResultOptions {
  const chosen = { ...CAMPAIGN_RESULT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
