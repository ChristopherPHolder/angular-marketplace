import type { Rental } from './rental';
import {
  canRentalBecome,
  isRentalOpen,
  nextRentalStatuses,
  rentalProblem,
} from './rental-rules';

const rental: Rental = {
  id: 'demo:1',
  status: 'reserved',
  assetId: 'demo:1',
  assetName: 'Somebody',
  userId: 'demo:1',
  userName: 'Somebody',
  from: '2026-03-09T12:00:00Z',
  until: '2026-03-09T12:00:00Z',
  price: { amount: 10, currency: 'EUR' },
  deposit: { amount: 60, currency: 'EUR' },
};
const create = (changes: Partial<Rental> = {}): Rental => ({
  ...rental,
  ...changes,
});

describe('the rules of a rental', () => {
  it('goes from reserved only where it may', () => {
    const one = create({ status: 'reserved' });

    expect(nextRentalStatuses(one)).toEqual(['out', 'cancelled']);
    expect(canRentalBecome(one, 'out')).toBe(true);
    expect(canRentalBecome(one, 'late')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isRentalOpen(create({ status: 'reserved' }))).toBe(true);
    expect(isRentalOpen(create({ status: 'returned' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(
      rentalProblem(
        create({ from: '2026-02-01T00:00:00Z', until: '2026-01-01T00:00:00Z' }),
      ),
    ).toBe('It ends before it starts');
    expect(
      rentalProblem(
        create({ from: '2026-01-01T00:00:00Z', until: '2026-02-01T00:00:00Z' }),
      ),
    ).toBeUndefined();
  });
});
