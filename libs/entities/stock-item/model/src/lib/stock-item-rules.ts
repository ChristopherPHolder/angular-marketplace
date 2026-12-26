import type { Money } from '@marketplace/toolkit/money';
import type { StockItem } from './stock-item';

/** What somebody could still buy. Nothing while it is checked or blocked. */
export function availableQuantity({
  status,
  quantity,
  reserved,
}: Pick<StockItem, 'status' | 'quantity' | 'reserved'>): number {
  return status === 'available' ? Math.max(0, quantity - reserved) : 0;
}

/** Goods on their way count: nobody wants to order them twice. */
export function isRunningLow(stock: StockItem): boolean {
  return (
    stock.status !== 'written-off' &&
    availableQuantity(stock) + stock.onOrder <= stock.reorderAt
  );
}

/** So many fill it up again. */
export function quantityToReorder(stock: StockItem): number {
  return isRunningLow(stock)
    ? Math.max(0, stock.reorderTo - availableQuantity(stock) - stock.onOrder)
    : 0;
}

export function stockValue({
  quantity,
  unitCost,
}: Pick<StockItem, 'quantity' | 'unitCost'>): Money {
  return {
    ...unitCost,
    amount: Math.round(quantity * unitCost.amount * 100) / 100,
  };
}

/** Why it can't be like this. */
export function stockItemProblem({
  quantity,
  reserved,
  reorderAt,
  reorderTo,
  status,
}: StockItem): string | undefined {
  if (!Number.isInteger(quantity)) return 'Only whole things can be in stock';
  if (quantity < 0) return 'There can’t be less than nothing in stock';
  if (reserved > quantity) return 'More is promised than there is';
  if (reorderTo < reorderAt) return 'Fill it up to more than where you reorder';
  if (status === 'written-off' && quantity > 0)
    return 'Take it out of the stock first';
  return undefined;
}
