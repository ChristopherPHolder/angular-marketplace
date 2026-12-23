// @vitest-environment node
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { onTestFinished } from 'vitest';
import { Storage, memoryStorage } from '@marketplace/toolkit/storage';
import { sqliteStorage } from './sqlite-storage';

const file = () => {
  const folder = mkdtempSync(join(tmpdir(), 'storage-'));
  onTestFinished(() => rmSync(folder, { recursive: true }));
  return join(folder, 'deeper', 'data.db');
};

describe.each([
  ['memory', () => memoryStorage()],
  ['sqlite', () => sqliteStorage(file())],
])('%s storage', (_name, open: () => Storage) => {
  it('keeps values by name and key, in the order they came', () => {
    const storage = open();
    const orders = storage.records<{ total: number }>('orders');

    orders.set('b', { total: 1 });
    orders.set('a', { total: 2 });
    orders.set('b', { total: 3 });
    storage.records('others').set('b', 'something else');

    expect(orders.get('b')).toEqual({ total: 3 });
    expect(orders.entries()).toEqual([
      ['b', { total: 3 }],
      ['a', { total: 2 }],
    ]);
    orders.delete('b');
    expect(orders.get('b')).toBeUndefined();
    expect(orders.entries()).toHaveLength(1);
    storage.close();
  });
});

describe(sqliteStorage, () => {
  it('still has everything after it was closed', () => {
    const path = file();
    const first = sqliteStorage(path);
    first.records('orders').set('1', null);
    first.close();

    const again = sqliteStorage(path);

    expect(again.records('orders').entries()).toEqual([['1', null]]);
    again.close();
  });
});
