import { closestReward } from './closest-reward';

describe(closestReward, () => {
  const rewards = [
    { id: 'big', name: 'Big', points: 900, kind: 'gift' },
    { id: 'small', name: 'Small', points: 100, kind: 'gift' },
  ] as const;

  it.each([
    [0, 'small'],
    [100, 'big'],
    [5000, 'big'],
  ])('with %d points it is %s', (balance, id) => {
    expect(closestReward(rewards, balance)?.id).toBe(id);
  });

  it('is nothing without rewards', () => {
    expect(closestReward([], 10)).toBeUndefined();
  });
});
