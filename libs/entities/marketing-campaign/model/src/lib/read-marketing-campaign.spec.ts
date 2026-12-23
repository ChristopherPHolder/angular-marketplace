import { readMarketingCampaign } from './read-marketing-campaign';
import {
  marketingCampaignWords,
  selectMarketingCampaigns,
} from './select-marketing-campaigns';
import type { MarketingCampaign } from './marketing-campaign';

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

describe(readMarketingCampaign, () => {
  it('reads what we send, and nothing else', () => {
    expect(
      readMarketingCampaign({ ...marketingCampaign, surprise: true }),
    ).toEqual(marketingCampaign);
  });

  it('refuses it without name', () => {
    expect(
      readMarketingCampaign({ ...marketingCampaign, name: undefined }),
    ).toBeUndefined();
    expect(
      readMarketingCampaign({ ...marketingCampaign, status: 'made-up' }),
    ).toBeUndefined();
    expect(readMarketingCampaign('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(
      readMarketingCampaign({ ...marketingCampaign, picture: Symbol() }),
    ).toEqual(marketingCampaign);
  });
});

describe(selectMarketingCampaigns, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...marketingCampaign,
      id: `demo:${id}`,
    }));
    const all = [marketingCampaign, ...others];

    expect(marketingCampaignWords(marketingCampaign)).toContain(
      'Spring clear-out',
    );
    expect(
      selectMarketingCampaigns(all, {
        text: 'spring',
        sort: '-id',
        pageSize: 3,
      }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectMarketingCampaigns(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(
      selectMarketingCampaigns(all, { text: 'zebra crossing' }).total,
    ).toBe(0);
  });
});
