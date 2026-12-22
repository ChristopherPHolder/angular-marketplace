import type { Quote } from './quote';
import {
  bestQuote,
  canQuoteBecome,
  extraCost,
  isQuoteOpen,
  nextQuoteStatuses,
} from './quote-rules';

const quote: Quote = {
  id: 'demo:1',
  status: 'requested',
  title: 'Loan over 36 months',
  provider: 'Fairlane Finance',
  kind: 'loan',
  customerId: 'demo:1',
  customerName: 'Somebody',
  total: { amount: 40, currency: 'EUR' },
  includes: ['Pickup'],
  createdAt: '2026-03-09T12:00:00Z',
  validUntil: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Quote> = {}): Quote => ({
  ...quote,
  ...changes,
});

describe('the rules of a quote', () => {
  it('goes from requested only where it may', () => {
    const one = create({ status: 'requested' });

    expect(nextQuoteStatuses(one)).toEqual(['offered', 'declined']);
    expect(canQuoteBecome(one, 'offered')).toBe(true);
    expect(canQuoteBecome(one, 'accepted')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isQuoteOpen(create({ status: 'requested' }))).toBe(true);
    expect(isQuoteOpen(create({ status: 'accepted' }))).toBe(false);
  });

  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('shows what paying monthly really costs', () => {
    expect(
      extraCost(create({ total: euros(1000), monthly: euros(90), months: 12 })),
    ).toBe(80);
    expect(extraCost(create({ total: euros(1000) }))).toBeUndefined();
  });

  it('finds the cheapest that is still valid', () => {
    const valid = {
      status: 'offered' as const,
      validUntil: '2026-03-20T12:00:00Z',
    };
    const quotes = [
      create({ id: 'demo:1', ...valid, total: euros(300) }),
      create({ id: 'demo:2', ...valid, total: euros(200) }),
      create({
        id: 'demo:3',
        ...valid,
        total: euros(100),
        validUntil: '2026-03-01T12:00:00Z',
      }),
    ];

    expect(bestQuote(quotes, new Date('2026-03-09T12:00:00Z'))?.id).toBe(
      'demo:2',
    );
  });
});
