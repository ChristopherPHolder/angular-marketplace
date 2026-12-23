import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { StockItem } from '@marketplace/entities/stock-item/model';

/** Without what is worked out each time: names and sums that follow from the rest. */
export type StockItemRecord = Omit<
  StockItem,
  'itemName' | 'placeName' | 'storeName' | 'itemNumber'
>;

/** Stock on the first day, the same ones every time the server starts. */
export function makeStockItems(
  demo: DemoStart,
  chance: Chance,
): readonly StockItemRecord[] {
  return demo.world.company.stock.map(({ cost, ...stock }) => ({
    ...stock,
    unitCost: cost,
    batch: chance.happens(0.4)
      ? `B-26-${String(chance.between(1, 12)).padStart(2, '0')}`
      : undefined,
    countedAt: chance.happens(0.8)
      ? demo.at(-chance.between(3, 200))
      : undefined,
    updatedAt: demo.at(-chance.mostlyLow(0.1, 30)),
  }));
}
