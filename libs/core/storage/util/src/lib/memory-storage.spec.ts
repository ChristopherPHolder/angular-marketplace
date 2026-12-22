import { MemoryStorage } from './memory-storage';

describe(MemoryStorage, () => {
  it('gives back what was kept', () => {
    const storage = new MemoryStorage();

    storage.set('bag', ['demo:1']);

    expect(storage.get('bag')).toEqual(['demo:1']);
  });

  it('forgets what was removed', () => {
    const storage = new MemoryStorage();
    storage.set('bag', ['demo:1']);

    storage.remove('bag');

    expect(storage.get('bag')).toBeUndefined();
  });
});
