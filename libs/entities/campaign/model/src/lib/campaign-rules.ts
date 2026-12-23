import type { Campaign } from './campaign';
import type { CampaignStatus } from './campaign-options';

/** What to call one, in a list or a page title. */
export function campaignTitle(campaign: Campaign): string {
  return campaign.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<CampaignStatus, readonly CampaignStatus[]>> = {
  draft: ['review'],
  review: ['running', 'rejected'],
  running: ['paused', 'ended'],
  paused: ['running', 'ended'],
  rejected: ['draft'],
  ended: [],
};

const OPEN: readonly CampaignStatus[] = [
  'draft',
  'review',
  'running',
  'paused',
  'rejected',
];

export function nextCampaignStatuses({
  status,
}: Pick<Campaign, 'status'>): readonly CampaignStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canCampaignBecome(
  { status }: Pick<Campaign, 'status'>,
  next: CampaignStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isCampaignOpen({ status }: Pick<Campaign, 'status'>): boolean {
  return OPEN.includes(status);
}

/** In percent of the times it was shown. */
export function clickRate({
  impressions = 0,
  clicks = 0,
}: Pick<Campaign, 'impressions' | 'clicks'>): number {
  return impressions > 0 ? Math.round((clicks / impressions) * 1000) / 10 : 0;
}

/** In percent, never more than all of it. */
export function budgetUsed({
  budget,
  spent,
}: Pick<Campaign, 'budget' | 'spent'>): number {
  return budget && spent && budget.amount > 0
    ? Math.min(100, Math.round((spent.amount / budget.amount) * 100))
    : 0;
}
