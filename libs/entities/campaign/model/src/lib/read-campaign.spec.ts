import { readCampaign } from './read-campaign';
import { campaignWords, selectCampaigns } from './select-campaigns';
import type { Campaign } from './campaign';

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

describe(readCampaign, () => {
  it('reads what we send, and nothing else', () => {
    expect(readCampaign({ ...campaign, surprise: true })).toEqual(campaign);
  });

  it('refuses it without name', () => {
    expect(readCampaign({ ...campaign, name: undefined })).toBeUndefined();
    expect(readCampaign({ ...campaign, status: 'made-up' })).toBeUndefined();
    expect(readCampaign('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readCampaign({ ...campaign, picture: Symbol() })).toEqual(campaign);
  });
});

describe(selectCampaigns, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...campaign, id: `demo:${id}` }));
    const all = [campaign, ...others];

    expect(campaignWords(campaign)).toContain('Autumn push');
    expect(
      selectCampaigns(all, { text: 'autumn', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectCampaigns(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectCampaigns(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
