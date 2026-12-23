import { readSupplierPrice } from './read-supplier-price';
import {
  supplierPriceWords,
  selectSupplierPrices,
} from './select-supplier-prices';
import type { SupplierPrice } from './supplier-price';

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

describe(readSupplierPrice, () => {
  it('reads what we send, and nothing else', () => {
    expect(readSupplierPrice({ ...supplierPrice, surprise: true })).toEqual(
      supplierPrice,
    );
  });

  it('refuses it without supplierId', () => {
    expect(
      readSupplierPrice({ ...supplierPrice, supplierId: undefined }),
    ).toBeUndefined();
    expect(
      readSupplierPrice({ ...supplierPrice, status: 'made-up' }),
    ).toBeUndefined();
    expect(readSupplierPrice('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(
      readSupplierPrice({ ...supplierPrice, supplierCode: Symbol() }),
    ).toEqual(supplierPrice);
  });
});

describe(selectSupplierPrices, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...supplierPrice,
      id: `demo:${id}`,
    }));
    const all = [supplierPrice, ...others];

    expect(supplierPriceWords(supplierPrice)).toContain('Somebody');
    expect(
      selectSupplierPrices(all, { text: 'somebody', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectSupplierPrices(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectSupplierPrices(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
