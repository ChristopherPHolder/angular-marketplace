import type { PriceList } from './price-list';
import {
  canPriceListBecome,
  isPriceListOpen,
  nextPriceListStatuses,
  priceListProblem,
} from './price-list-rules';

const priceList: PriceList = {
  id: 'demo:1',
  status: 'draft',
  name: 'Wholesale spring',
  discount: 0,
  validFrom: '2026-03-09T12:00:00Z',
  entries: [
    { product: 'Desk lamp', price: { amount: 5, currency: 'EUR' }, from: 1 },
  ],
};
const create = (changes: Partial<PriceList> = {}): PriceList => ({
  ...priceList,
  ...changes,
});

describe('the rules of a price list', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextPriceListStatuses(one)).toEqual(['active']);
    expect(canPriceListBecome(one, 'active')).toBe(true);
    expect(canPriceListBecome(one, 'expired')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isPriceListOpen(create({ status: 'draft' }))).toBe(true);
    expect(isPriceListOpen(create({ status: 'active' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(priceListProblem(create({ status: 'active', entries: [] }))).toBe(
      'Add a price first',
    );
    expect(priceListProblem(create({ status: 'active' }))).toBeUndefined();
  });
});
