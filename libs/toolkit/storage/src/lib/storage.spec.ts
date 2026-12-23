import { memoryStorage } from './storage';

describe(memoryStorage, () => {
  it('shares what is kept under a name, and nothing with another storage', () => {
    const storage = memoryStorage();
    storage.records('orders').set('1', 'bag');

    expect(storage.records('orders').get('1')).toBe('bag');
    expect(memoryStorage().records('orders').entries()).toEqual([]);
  });
});
