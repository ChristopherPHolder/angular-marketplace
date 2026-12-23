import type { Cover } from './cover';
import {
  canCoverBecome,
  coverProblem,
  isCoverOpen,
  nextCoverStatuses,
} from './cover-rules';

const cover: Cover = {
  id: 'demo:1',
  status: 'quoted',
  product: 'Parcel cover',
  userId: 'demo:1',
  userName: 'Somebody',
  premium: { amount: 2, currency: 'EUR' },
  insured: { amount: 500, currency: 'EUR' },
  excess: { amount: 0, currency: 'EUR' },
  startsAt: '2026-03-09T12:00:00Z',
  endsAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Cover> = {}): Cover => ({
  ...cover,
  ...changes,
});

describe('the rules of a cover', () => {
  it('goes from quoted only where it may', () => {
    const one = create({ status: 'quoted' });

    expect(nextCoverStatuses(one)).toEqual(['active', 'cancelled']);
    expect(canCoverBecome(one, 'active')).toBe(true);
    expect(canCoverBecome(one, 'expired')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isCoverOpen(create({ status: 'quoted' }))).toBe(true);
    expect(isCoverOpen(create({ status: 'cancelled' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(
      coverProblem(
        create({
          insured: { amount: 100, currency: 'EUR' },
          excess: { amount: 200, currency: 'EUR' },
        }),
      ),
    ).toBe('The own share is more than what is insured');
    expect(
      coverProblem(
        create({
          insured: { amount: 500, currency: 'EUR' },
          excess: { amount: 50, currency: 'EUR' },
        }),
      ),
    ).toBeUndefined();
  });
});
