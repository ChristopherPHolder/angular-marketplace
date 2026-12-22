import { quoteMother } from '@marketplace/entities/quote/testing';
import { daysLeft, sortOffers } from './sort-offers';

const NOW = new Date('2026-03-09T18:00:00Z');

const offer = (
  id: string,
  status: 'offered' | 'requested' | 'accepted' | 'declined',
  validUntil = '2026-03-20T00:00:00Z',
) => quoteMother.build({ id, status, validUntil });

describe(sortOffers, () => {
  it('has first what runs out first', () => {
    const { toAnswer } = sortOffers(
      [
        offer('later', 'offered', '2026-03-30T00:00:00Z'),
        offer('today', 'offered', '2026-03-09T23:00:00Z'),
        offer('soon', 'offered', '2026-03-12T00:00:00Z'),
      ],
      NOW,
    );

    expect(toAnswer.map(({ id }) => id)).toEqual(['today', 'soon', 'later']);
  });

  it('does not ask for an answer that comes too late', () => {
    const sorted = sortOffers(
      [
        offer('late', 'offered', '2026-03-08T00:00:00Z'),
        offer('no', 'declined'),
      ],
      NOW,
    );

    expect(sorted.toAnswer).toEqual([]);
    expect(sorted.over.map(({ id }) => id).sort()).toEqual(['late', 'no']);
  });
});

describe(daysLeft, () => {
  it.each([
    ['2026-03-09T01:00:00Z', 0],
    ['2026-03-12T23:00:00Z', 3],
    ['2026-03-07T10:00:00Z', -2],
  ])('until %s are %d', (validUntil, days) => {
    expect(daysLeft(offer('one', 'offered', validUntil), NOW)).toBe(days);
  });
});
