import type { StockItem } from './stock-item';
import {
  availableQuantity,
  canStockItemBecome,
  isRunningLow,
  isStockItemOpen,
  nextStockItemStatuses,
  quantityToReorder,
  stockItemProblem,
  stockValue,
} from './stock-item-rules';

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
const create = (changes: Partial<StockItem> = {}): StockItem => ({
  ...stockItem,
  ...changes,
});

describe('the rules of a stock item', () => {
  it('goes from available only where it may', () => {
    const one = create({ status: 'available' });

    expect(nextStockItemStatuses(one)).toEqual(['checking', 'blocked']);
    expect(canStockItemBecome(one, 'checking')).toBe(true);
    expect(canStockItemBecome(one, 'written-off')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isStockItemOpen(create({ status: 'checking' }))).toBe(true);
    expect(isStockItemOpen(create({ status: 'written-off' }))).toBe(false);
  });

  const stock = {
    status: 'available',
    quantity: 10,
    reserved: 4,
    onOrder: 0,
    reorderAt: 5,
    reorderTo: 30,
  } as const;

  it('can’t go below zero, or below what is promised', () => {
    expect(stockItemProblem(create({ ...stock, quantity: -1 }))).toBe(
      'There can’t be less than nothing in stock',
    );
    expect(stockItemProblem(create({ ...stock, quantity: 3 }))).toBe(
      'More is promised than there is',
    );
    expect(stockItemProblem(create({ ...stock, quantity: 4.5 }))).toBe(
      'Only whole things can be in stock',
    );
    expect(stockItemProblem(create(stock))).toBeUndefined();
  });

  it('is written off only when nothing is left', () => {
    expect(stockItemProblem(create({ ...stock, status: 'written-off' }))).toBe(
      'Take it out of the stock first',
    );
  });

  it('is reordered when it runs low and nothing is on its way', () => {
    expect(isRunningLow(create(stock))).toBe(false);
    expect(quantityToReorder(create({ ...stock, quantity: 8 }))).toBe(26);
    expect(
      quantityToReorder(create({ ...stock, quantity: 8, onOrder: 20 })),
    ).toBe(0);
  });

  it('can’t be bought while somebody checks it', () => {
    expect(availableQuantity(stock)).toBe(6);
    expect(availableQuantity({ ...stock, status: 'checking' })).toBe(0);
  });

  it('is worth what it cost', () => {
    expect(
      stockValue(
        create({ quantity: 3, unitCost: { amount: 1.15, currency: 'EUR' } }),
      ),
    ).toEqual({ amount: 3.45, currency: 'EUR' });
  });
});
