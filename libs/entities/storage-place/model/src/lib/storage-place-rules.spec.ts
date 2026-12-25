import type { StoragePlace } from './storage-place';
import {
  canStore,
  freeSpace,
  storagePlaceProblem,
} from './storage-place-rules';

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
const create = (changes: Partial<StoragePlace> = {}): StoragePlace => ({
  ...storagePlace,
  ...changes,
});

describe('the rules of a storage place', () => {
  it('takes what fits, while it is in use', () => {
    const place = create({ capacity: 10, used: 7 });

    expect(freeSpace(place)).toBe(3);
    expect(canStore(place, 3)).toBe(true);
    expect(canStore(place, 4)).toBe(false);
    expect(canStore({ ...place, status: 'blocked' }, 1)).toBe(false);
  });

  it('can’t hold more than fits, and closes only when it is empty', () => {
    expect(storagePlaceProblem(create({ capacity: 10, used: 11 }))).toBe(
      'That doesn’t fit in',
    );
    expect(
      storagePlaceProblem(create({ capacity: 10, used: 1, status: 'closed' })),
    ).toBe('There is still something in it');
    expect(
      storagePlaceProblem(create({ capacity: 10, used: 0, status: 'closed' })),
    ).toBeUndefined();
    expect(
      storagePlaceProblem(create({ capacity: 10, used: 0, status: 'blocked' })),
    ).toBe('Say why it is blocked');
  });
});
