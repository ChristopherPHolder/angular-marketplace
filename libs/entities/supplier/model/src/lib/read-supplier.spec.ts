import { readSupplier } from './read-supplier';
import { supplierWords, selectSuppliers } from './select-suppliers';
import type { Supplier } from './supplier';

const supplier: Supplier = {
  id: 'demo:1',
  status: 'proposed',
  name: 'Alderway Wholesale',
  number: 'L-701',
  contactName: 'Ada Field',
  email: 'ada@mail.invalid',
  street: '12 Harbour Street',
  city: 'Eastmere',
  country: 'AT',
  goods: ['Lamps'],
  minimumOrder: { amount: 50, currency: 'EUR' },
  deliveryDays: 2,
  paymentDays: 7,
  onTime: 70,
  faulty: 0,
  since: '2026-03-09T12:00:00Z',
};

describe(readSupplier, () => {
  it('reads what we send, and nothing else', () => {
    expect(readSupplier({ ...supplier, surprise: true })).toEqual(supplier);
  });

  it('refuses it without name', () => {
    expect(readSupplier({ ...supplier, name: undefined })).toBeUndefined();
    expect(readSupplier({ ...supplier, status: 'made-up' })).toBeUndefined();
    expect(readSupplier('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readSupplier({ ...supplier, logo: Symbol() })).toEqual(supplier);
  });
});

describe(selectSuppliers, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...supplier, id: `demo:${id}` }));
    const all = [supplier, ...others];

    expect(supplierWords(supplier)).toContain('Alderway Wholesale');
    expect(
      selectSuppliers(all, { text: 'alderway', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectSuppliers(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectSuppliers(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
