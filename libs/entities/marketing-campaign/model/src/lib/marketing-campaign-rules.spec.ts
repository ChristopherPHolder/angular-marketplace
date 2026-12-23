import type { MarketingCampaign } from './marketing-campaign';
import {
  canMarketingCampaignBecome,
  isMarketingCampaignOpen,
  marketingCampaignProblem,
  nextMarketingCampaignStatuses,
  openRate,
} from './marketing-campaign-rules';

const marketingCampaign: MarketingCampaign = {
  id: 'demo:1',
  status: 'draft',
  name: 'Spring clear-out',
  channel: 'email',
  subject: 'Room for something new',
  message: 'Take a look at what arrived this week.',
  audience: 'Everybody',
  budget: { amount: 100, currency: 'EUR' },
  spent: { amount: 0, currency: 'EUR' },
  sent: 0,
  opened: 0,
  clicked: 0,
  startsAt: '2026-03-09T12:00:00Z',
};
const create = (
  changes: Partial<MarketingCampaign> = {},
): MarketingCampaign => ({ ...marketingCampaign, ...changes });

describe('the rules of a marketing campaign', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextMarketingCampaignStatuses(one)).toEqual(['scheduled']);
    expect(canMarketingCampaignBecome(one, 'scheduled')).toBe(true);
    expect(canMarketingCampaignBecome(one, 'running')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isMarketingCampaignOpen(create({ status: 'draft' }))).toBe(true);
    expect(isMarketingCampaignOpen(create({ status: 'done' }))).toBe(false);
  });

  it('knows how many opened it', () => {
    expect(openRate({ sent: 200, opened: 50 })).toBe(25);
    expect(openRate({ sent: 0, opened: 0 })).toBe(0);
  });

  it('ends after it starts', () => {
    const times = {
      startsAt: '2026-03-02T10:00:00Z',
      endsAt: '2026-03-01T10:00:00Z',
    };

    expect(
      marketingCampaignProblem(
        create({ ...times, budget: { amount: 1, currency: 'EUR' } }),
      ),
    ).toBe('It has to end after it starts');
  });
});
