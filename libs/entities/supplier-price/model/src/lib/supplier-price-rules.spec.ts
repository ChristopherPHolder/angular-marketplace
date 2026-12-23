import type { SupplierPrice } from './supplier-price';
import {
  bestSupplierPrice,
  canSupplierPriceBecome,
  isSupplierPriceOpen,
  isSupplierPriceValid,
  nextSupplierPriceStatuses,
  supplierPriceProblem,
} from './supplier-price-rules';

const supplierPrice: SupplierPrice = {
  id: 'demo:1',
  status: 'asked',
  supplierId: 'demo:1',
  supplierName: 'Somebody',
  itemId: 'demo:1',
  itemName: 'Somebody',
  price: { amount: 4, currency: 'EUR' },
  minimumQuantity: 1,
  deliveryDays: 2,
  preferred: false,
  updatedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<SupplierPrice> = {}): SupplierPrice => ({
  ...supplierPrice,
  ...changes,
});

describe('the rules of a supplier price', () => {
  it('goes from asked only where it may', () => {
    const one = create({ status: 'asked' });

    expect(nextSupplierPriceStatuses(one)).toEqual(['offered', 'ended']);
    expect(canSupplierPriceBecome(one, 'offered')).toBe(true);
    expect(canSupplierPriceBecome(one, 'agreed')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isSupplierPriceOpen(create({ status: 'asked' }))).toBe(true);
    expect(isSupplierPriceOpen(create({ status: 'agreed' }))).toBe(false);
  });

  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('picks the cheapest for that many', () => {
    const prices = [
      create({
        id: 'demo:1',
        status: 'agreed',
        price: euros(10),
        minimumQuantity: 1,
        validUntil: undefined,
      }),
      create({
        id: 'demo:2',
        status: 'agreed',
        price: euros(8),
        minimumQuantity: 50,
        validUntil: undefined,
      }),
    ];

    expect(bestSupplierPrice(prices, 10)?.id).toBe('demo:1');
    expect(bestSupplierPrice(prices, 60)?.id).toBe('demo:2');
  });

  it('runs out', () => {
    const price = create({
      status: 'agreed',
      validUntil: '2026-03-01T00:00:00Z',
    });

    expect(isSupplierPriceValid(price, new Date('2026-02-01T00:00:00Z'))).toBe(
      true,
    );
    expect(isSupplierPriceValid(price, new Date('2026-04-01T00:00:00Z'))).toBe(
      false,
    );
    expect(supplierPriceProblem({ ...price, price: euros(0) })).toBe(
      'Say what it costs first',
    );
  });
});
