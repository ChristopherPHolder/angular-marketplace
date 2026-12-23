import { loyaltyAnswer } from './provide-loyalty-fakes';

describe(loyaltyAnswer, () => {
  it('fits together', () => {
    const { membership, ledger } = loyaltyAnswer({ points: 600 });

    expect(membership.level.name).toBe('Gold');
    expect(ledger.balance).toBe(600);
  });
});
