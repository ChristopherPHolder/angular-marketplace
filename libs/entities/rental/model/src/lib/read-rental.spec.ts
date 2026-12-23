import { readRental } from './read-rental';
import { rentalWords, selectRentals } from './select-rentals';
import type { Rental } from './rental';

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

describe(readRental, () => {
  it('reads what we send, and nothing else', () => {
    expect(readRental({ ...rental, surprise: true })).toEqual(rental);
  });

  it('refuses it without assetId', () => {
    expect(readRental({ ...rental, assetId: undefined })).toBeUndefined();
    expect(readRental({ ...rental, status: 'made-up' })).toBeUndefined();
    expect(readRental('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readRental({ ...rental, returnedAt: Symbol() })).toEqual(rental);
  });
});

describe(selectRentals, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...rental, id: `demo:${id}` }));
    const all = [rental, ...others];

    expect(rentalWords(rental)).toContain('Somebody');
    expect(
      selectRentals(all, { text: 'somebody', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectRentals(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectRentals(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
