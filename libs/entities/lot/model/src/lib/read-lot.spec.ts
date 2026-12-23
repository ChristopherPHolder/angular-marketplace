import { readLot } from './read-lot';
import { lotWords, selectLots } from './select-lots';
import type { Lot } from './lot';

const lot: Lot = {
  id: 'demo:1',
  status: 'draft',
  number: 1,
  title: 'Station clock',
  description: 'It runs. One glass has a small chip.',
  saleId: 'demo:1',
  saleName: 'Somebody',
  estimate: { amount: 50, currency: 'EUR' },
  startingPrice: { amount: 20, currency: 'EUR' },
  bids: 0,
  closesAt: '2026-03-09T12:00:00Z',
};

describe(readLot, () => {
  it('reads what we send, and nothing else', () => {
    expect(readLot({ ...lot, surprise: true })).toEqual(lot);
  });

  it('refuses it without number', () => {
    expect(readLot({ ...lot, number: undefined })).toBeUndefined();
    expect(readLot({ ...lot, status: 'made-up' })).toBeUndefined();
    expect(readLot('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readLot({ ...lot, picture: Symbol() })).toEqual(lot);
  });
});

describe(selectLots, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...lot, id: `demo:${id}` }));
    const all = [lot, ...others];

    expect(lotWords(lot)).toContain('Station clock');
    expect(
      selectLots(all, { text: 'station', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectLots(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectLots(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
