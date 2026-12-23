import type { RateCard } from './rate-card';
import {
  canRateCardBecome,
  isRateCardOpen,
  nextRateCardStatuses,
  rateCardProblem,
} from './rate-card-rules';

const rateCard: RateCard = {
  id: 'demo:1',
  status: 'draft',
  name: 'Small parcels',
  carrierId: 'demo:1',
  carrierName: 'Somebody',
  service: 'Standard',
  zone: 'local',
  base: { amount: 3, currency: 'EUR' },
  perKilo: { amount: 0, currency: 'EUR' },
  leadDays: 1,
  validFrom: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<RateCard> = {}): RateCard => ({
  ...rateCard,
  ...changes,
});

describe('the rules of a rate card', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextRateCardStatuses(one)).toEqual(['active', 'retired']);
    expect(canRateCardBecome(one, 'active')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isRateCardOpen(create({ status: 'draft' }))).toBe(true);
    expect(isRateCardOpen(create({ status: 'retired' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(
      rateCardProblem(create({ base: { amount: 0, currency: 'EUR' } })),
    ).toBe('A parcel costs something');
    expect(
      rateCardProblem(create({ base: { amount: 5, currency: 'EUR' } })),
    ).toBeUndefined();
  });
});
