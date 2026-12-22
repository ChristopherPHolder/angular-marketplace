import { OfflineWrite, addWrite } from './waiting-writes';

describe(addWrite, () => {
  const two: OfflineWrite = quantity('bag/lines/1', 2);

  it('keeps the order in which things were changed', () => {
    expect(addWrite([two], quantity('bag/lines/2', 1))).toMatchObject([
      { path: 'bag/lines/1' },
      { path: 'bag/lines/2' },
    ]);
  });

  it('only keeps the last of several changes to the same thing', () => {
    expect(addWrite([two], quantity('bag/lines/1', 3))).toEqual([
      { method: 'PUT', path: 'bag/lines/1', body: { quantity: 3 } },
    ]);
  });

  it('forgets a change to something that is removed afterwards', () => {
    const removal = { method: 'DELETE', path: 'bag/lines/1' } as const;

    expect(addWrite([two], removal)).toEqual([removal]);
  });

  function quantity(path: string, quantity: number): OfflineWrite {
    return { method: 'PUT', path, body: { quantity } };
  }
});
