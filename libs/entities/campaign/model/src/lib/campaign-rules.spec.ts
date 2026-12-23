import type { Campaign } from './campaign';
import {
  budgetUsed,
  canCampaignBecome,
  clickRate,
  isCampaignOpen,
  nextCampaignStatuses,
} from './campaign-rules';

const campaign: Campaign = {
  id: 'demo:1',
  status: 'draft',
  name: 'Autumn push',
  advertiserId: 'demo:1',
  advertiserName: 'Somebody',
  goal: 'views',
  placement: 'search-results',
  listingIds: ['demo:1'],
  audience: 'Everyone nearby',
  budget: { amount: 50, currency: 'EUR' },
  spent: { amount: 0, currency: 'EUR' },
  impressions: 100,
  clicks: 2,
  sales: 0,
  startsAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Campaign> = {}): Campaign => ({
  ...campaign,
  ...changes,
});

describe('the rules of a campaign', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextCampaignStatuses(one)).toEqual(['review']);
    expect(canCampaignBecome(one, 'review')).toBe(true);
    expect(canCampaignBecome(one, 'running')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isCampaignOpen(create({ status: 'draft' }))).toBe(true);
    expect(isCampaignOpen(create({ status: 'ended' }))).toBe(false);
  });

  it('measures what it brings and costs', () => {
    const euros = (amount: number) => ({ amount, currency: 'EUR' });

    expect(clickRate({ impressions: 2000, clicks: 45 })).toBe(2.3);
    expect(clickRate({ impressions: 0, clicks: 0 })).toBe(0);
    expect(budgetUsed({ budget: euros(200), spent: euros(50) })).toBe(25);
    expect(budgetUsed({ budget: euros(200), spent: euros(260) })).toBe(100);
  });
});
