import type { MarketingCampaign } from './marketing-campaign';
import type { MarketingCampaignStatus } from './marketing-campaign-options';

/** What to call one, in a list or a page title. */
export function marketingCampaignTitle(
  marketingCampaign: MarketingCampaign,
): string {
  return marketingCampaign.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<
  Record<MarketingCampaignStatus, readonly MarketingCampaignStatus[]>
> = {
  draft: ['scheduled'],
  scheduled: ['running', 'draft'],
  running: ['paused', 'done'],
  paused: ['running', 'done'],
  done: [],
};

const OPEN: readonly MarketingCampaignStatus[] = [
  'draft',
  'scheduled',
  'running',
  'paused',
];

export function nextMarketingCampaignStatuses({
  status,
}: Pick<MarketingCampaign, 'status'>): readonly MarketingCampaignStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canMarketingCampaignBecome(
  { status }: Pick<MarketingCampaign, 'status'>,
  next: MarketingCampaignStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isMarketingCampaignOpen({
  status,
}: Pick<MarketingCampaign, 'status'>): boolean {
  return OPEN.includes(status);
}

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
