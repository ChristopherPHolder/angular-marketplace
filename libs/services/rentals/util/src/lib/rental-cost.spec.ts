import { Listing } from '@marketplace/entities/listing/model';
import { isRentedByDay, rentalCost } from './rental-cost';

const euros = (amount: number) => ({ amount, currency: 'EUR' });

describe(rentalCost, () => {
  it('counts nights, and keeps a part until it is back', () => {
    expect(
      rentalCost(
        { price: euros(89.9), per: 'night' },
        { from: '2026-05-04', to: '2026-05-09' },
      ),
    ).toEqual({ count: 5, total: euros(449.5), deposit: euros(90) });
  });

  it.each([
    ['2026-05-11', 1],
    ['2026-05-12', 2],
  ])('counts a week once it has started, until %s', (to, count) => {
    expect(
      rentalCost(
        { price: euros(300), per: 'week' },
        { from: '2026-05-04', to },
      ),
    ).toMatchObject({ count, total: euros(300 * count) });
  });

  it.each([
    ['2026-02-28', 1],
    ['2026-03-01', 2],
    ['2026-07-31', 6],
  ])('counts months as the calendar does, until %s', (to, count) => {
    expect(
      rentalCost(
        { price: euros(1200), per: 'month' },
        { from: '2026-01-31', to },
      ),
    ).toMatchObject({ count });
  });

  it('keeps at least fifty', () => {
    expect(
      rentalCost(
        { price: euros(12), per: 'night' },
        { from: '2026-05-04', to: '2026-05-05' },
      )?.deposit,
    ).toEqual(euros(50));
  });

  it('costs nothing without a night', () => {
    expect(
      rentalCost(
        { price: euros(12), per: 'night' },
        { from: '2026-05-04', to: '2026-05-04' },
      ),
    ).toBeUndefined();
  });

  it('knows nothing about what is only sold', () => {
    expect(
      rentalCost(
        { price: euros(12), per: 'once' },
        { from: '2026-05-04', to: '2026-05-08' },
      ),
    ).toBeUndefined();
  });
});

describe(isRentedByDay, () => {
  it.each<[Listing['per'], boolean]>([
    ['night', true],
    ['month', true],
    ['once', false],
    ['hour', false],
  ])('knows what is rented by the %s', (per, isRented) => {
    expect(isRentedByDay({ per })).toBe(isRented);
  });
});
