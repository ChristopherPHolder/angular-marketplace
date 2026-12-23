import { readReward } from './read-reward';
import { rewardWords, selectRewards } from './select-rewards';
import type { Reward } from './reward';

const reward: Reward = {
  id: 'demo:1',
  status: 'draft',
  title: 'Free delivery',
  points: 50,
  kind: 'voucher',
  stock: 1,
  redeemed: 0,
};

describe(readReward, () => {
  it('reads what we send, and nothing else', () => {
    expect(readReward({ ...reward, surprise: true })).toEqual(reward);
  });

  it('refuses it without title', () => {
    expect(readReward({ ...reward, title: undefined })).toBeUndefined();
    expect(readReward({ ...reward, status: 'made-up' })).toBeUndefined();
    expect(readReward('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readReward({ ...reward, description: Symbol() })).toEqual(reward);
  });
});

describe(selectRewards, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...reward, id: `demo:${id}` }));
    const all = [reward, ...others];

    expect(rewardWords(reward)).toContain('Free delivery');
    expect(
      selectRewards(all, { text: 'free', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectRewards(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectRewards(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
