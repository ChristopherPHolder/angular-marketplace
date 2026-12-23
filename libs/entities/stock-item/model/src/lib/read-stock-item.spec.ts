import { readStockItem } from './read-stock-item';
import { stockItemWords, selectStockItems } from './select-stock-items';
import type { StockItem } from './stock-item';

const stockItem: StockItem = {
  id: 'demo:1',
  status: 'available',
  itemId: 'demo:1',
  itemName: 'Somebody',
  itemNumber: 'N-1001',
  placeId: 'demo:1',
  placeName: 'Somebody',
  quantity: 10,
  reserved: 0,
  onOrder: 0,
  reorderAt: 4,
  reorderTo: 20,
  unitCost: { amount: 5, currency: 'EUR' },
  updatedAt: '2026-03-09T12:00:00Z',
};

describe(readStockItem, () => {
  it('reads what we send, and nothing else', () => {
    expect(readStockItem({ ...stockItem, surprise: true })).toEqual(stockItem);
  });

  it('refuses it without itemId', () => {
    expect(readStockItem({ ...stockItem, itemId: undefined })).toBeUndefined();
    expect(readStockItem({ ...stockItem, status: 'made-up' })).toBeUndefined();
    expect(readStockItem('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readStockItem({ ...stockItem, batch: Symbol() })).toEqual(stockItem);
  });
});

describe(selectStockItems, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...stockItem, id: `demo:${id}` }));
    const all = [stockItem, ...others];

    expect(stockItemWords(stockItem)).toContain('Somebody');
    expect(
      selectStockItems(all, { text: 'somebody', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectStockItems(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectStockItems(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
