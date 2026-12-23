import type { Reward } from './reward';
import {
  canRewardBecome,
  isRewardOpen,
  nextRewardStatuses,
  rewardProblem,
} from './reward-rules';

const reward: Reward = {
  id: 'demo:1',
  status: 'draft',
  title: 'Free delivery',
  points: 50,
  kind: 'voucher',
  stock: 1,
  redeemed: 0,
};
const create = (changes: Partial<Reward> = {}): Reward => ({
  ...reward,
  ...changes,
});

describe('the rules of a reward', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextRewardStatuses(one)).toEqual(['offered']);
    expect(canRewardBecome(one, 'offered')).toBe(true);
    expect(canRewardBecome(one, 'paused')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isRewardOpen(create({ status: 'draft' }))).toBe(true);
    expect(isRewardOpen(create({ status: 'gone' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(rewardProblem(create({ status: 'offered', stock: 0 }))).toBe(
      'There is none left to offer',
    );
    expect(
      rewardProblem(create({ status: 'offered', stock: 3 })),
    ).toBeUndefined();
  });
});
