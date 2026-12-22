import { readStore } from './read-store';
import { storeWords, selectStores } from './select-stores';
import type { Store } from './store';

const store: Store = {
  id: 'demo:1',
  status: 'planned',
  name: 'Eastmere store',
  managerId: 'demo:1',
  managerName: 'Somebody',
  street: '12 Harbour Street',
  postalCode: '10200',
  city: 'Eastmere',
  country: 'AT',
  phone: '+00 555 0151',
  coordinates: { latitude: 40, longitude: -30 },
  hours: [{ weekday: 1, opens: '09:00', closes: '18:00' }],
  closures: [{ from: '2026-12-24', reason: 'Holidays' }],
  timeZone: 'Europe/Vienna',
  services: ['Pick up orders'],
  area: 60,
};

describe(readStore, () => {
  it('reads what we send, and nothing else', () => {
    expect(readStore({ ...store, surprise: true })).toEqual(store);
  });

  it('refuses it without name', () => {
    expect(readStore({ ...store, name: undefined })).toBeUndefined();
    expect(readStore({ ...store, status: 'made-up' })).toBeUndefined();
    expect(readStore('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readStore({ ...store, picture: Symbol() })).toEqual(store);
  });
});

describe(selectStores, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...store, id: `demo:${id}` }));
    const all = [store, ...others];

    expect(storeWords(store)).toContain('Eastmere store');
    expect(
      selectStores(all, { text: 'eastmere', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectStores(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectStores(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
