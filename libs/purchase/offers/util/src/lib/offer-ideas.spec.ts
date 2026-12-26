import { offerIdeas, offerProblem, outlookOf } from './offer-ideas';

describe('ideas for an offer', () => {
  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('are round, below the price, and never the same twice', () => {
    expect(offerIdeas(euros(235)).map(({ amount }) => amount.amount)).toEqual([
      225, 210, 200, 188,
    ]);
    expect(offerIdeas(euros(2)).map(({ amount }) => amount.amount)).toEqual([
      1.5,
    ]);
    expect(offerIdeas(euros(0))).toEqual([]);
  });

  it('comes with what sellers usually make of it', () => {
    expect(
      [95, 80, 40].map((amount) => outlookOf(amount, euros(100)).name),
    ).toEqual(['good', 'fair', 'low']);
  });

  it('is nothing, or no more than the price', () => {
    expect(offerProblem(null, euros(100))).toBe('Say what you would pay');
    expect(offerProblem(120, euros(100))).toBe('It costs less than that');
    expect(offerProblem(100, euros(100))).toBeUndefined();
  });
});
