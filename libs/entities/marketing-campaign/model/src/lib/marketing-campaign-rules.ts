import type { MarketingCampaign } from './marketing-campaign';

/** From 0 to 100. */
export function openRate({
  sent,
  opened,
}: Pick<MarketingCampaign, 'sent' | 'opened'>): number {
  return sent ? Math.round((opened / sent) * 100) : 0;
}

export function marketingCampaignProblem({
  startsAt,
  endsAt,
  budget,
}: MarketingCampaign): string | undefined {
  if (budget.amount < 0) return 'A budget can’t be less than nothing';
  if (endsAt && Date.parse(endsAt) <= Date.parse(startsAt))
    return 'It has to end after it starts';
  return undefined;
}
