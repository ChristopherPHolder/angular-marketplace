import { readStockMovement } from './read-stock-movement';
import {
  stockMovementWords,
  selectStockMovements,
} from './select-stock-movements';
import type { StockMovement } from './stock-movement';

const stockMovement: StockMovement = {
  id: 'demo:1',
  status: 'planned',
  stockItemId: 'demo:1',
  stockItemName: 'Somebody',
  kind: 'received',
  quantity: 1,
  byId: 'demo:1',
  byName: 'Somebody',
  movedAt: '2026-03-09T12:00:00Z',
};

describe(readStockMovement, () => {
  it('reads what we send, and nothing else', () => {
    expect(readStockMovement({ ...stockMovement, surprise: true })).toEqual(
      stockMovement,
    );
  });

  it('refuses it without stockItemId', () => {
    expect(
      readStockMovement({ ...stockMovement, stockItemId: undefined }),
    ).toBeUndefined();
    expect(
      readStockMovement({ ...stockMovement, status: 'made-up' }),
    ).toBeUndefined();
    expect(readStockMovement('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readStockMovement({ ...stockMovement, reason: Symbol() })).toEqual(
      stockMovement,
    );
  });
});

describe(selectStockMovements, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...stockMovement,
      id: `demo:${id}`,
    }));
    const all = [stockMovement, ...others];

    expect(stockMovementWords(stockMovement)).toContain('Somebody');
    expect(
      selectStockMovements(all, { text: 'somebody', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectStockMovements(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectStockMovements(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
