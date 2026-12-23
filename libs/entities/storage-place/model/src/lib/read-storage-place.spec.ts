import { readStoragePlace } from './read-storage-place';
import {
  storagePlaceWords,
  selectStoragePlaces,
} from './select-storage-places';
import type { StoragePlace } from './storage-place';

const storagePlace: StoragePlace = {
  id: 'demo:1',
  status: 'open',
  code: 'A-01-1',
  zone: 'shelf',
  capacity: 80,
  used: 0,
  column: 1,
  row: 1,
};

describe(readStoragePlace, () => {
  it('reads what we send, and nothing else', () => {
    expect(readStoragePlace({ ...storagePlace, surprise: true })).toEqual(
      storagePlace,
    );
  });

  it('refuses it without code', () => {
    expect(
      readStoragePlace({ ...storagePlace, code: undefined }),
    ).toBeUndefined();
    expect(
      readStoragePlace({ ...storagePlace, status: 'made-up' }),
    ).toBeUndefined();
    expect(readStoragePlace('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readStoragePlace({ ...storagePlace, note: Symbol() })).toEqual(
      storagePlace,
    );
  });
});

describe(selectStoragePlaces, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...storagePlace,
      id: `demo:${id}`,
    }));
    const all = [storagePlace, ...others];

    expect(storagePlaceWords(storagePlace)).toContain('A-01-1');
    expect(
      selectStoragePlaces(all, { text: 'a-01-1', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectStoragePlaces(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectStoragePlaces(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
