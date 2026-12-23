import type { Money } from '@marketplace/toolkit/money';
import type { Chance } from './chance';
import type { MakeCompany } from './company';
import type { WorldItem, WorldPurchaseOrder } from './company-goods';
import { OPEN_STORES } from './company-stores';
import { CITIES } from './made-up-names';

export type Zone =
  | 'shelf'
  | 'bulk'
  | 'cold'
  | 'locked'
  | 'goods-in'
  | 'dispatch'
  | 'returns'
  | 'shop';
export interface WorldPlace {
  readonly id: string;
  /** What is written on it. */
  readonly name: string;
  readonly zone: Zone;
  readonly storeId?: string;
  readonly column: number;
  readonly row: number;
  readonly capacity: number;
  readonly used: number;
}
export interface WorldStock {
  readonly id: string;
  readonly itemId: string;
  readonly placeId: string;
  readonly storeId?: string;
  readonly status: 'available' | 'checking' | 'blocked' | 'written-off';
  readonly quantity: number;
  readonly reserved: number;
  readonly onOrder: number;
  readonly reorderAt: number;
  readonly reorderTo: number;
  readonly cost: Money;
}

type Shelf = Omit<WorldPlace, 'capacity' | 'used'>;

function makeShelves({ count }: MakeCompany): readonly Shelf[] {
  const shelves = ['A', 'B', 'C', 'D'].flatMap((aisle, column) =>
    count(9, (at) => ({
      name: `${aisle}-0${Math.ceil(at / 3)}-${((at - 1) % 3) + 1}`,
      zone: 'shelf' as const,
      column: column * 2 + 2,
      row: Math.ceil(at / 3) + 1,
    })),
  );
  const special = (
    [
      ['IN-1', 'goods-in'],
      ['IN-2', 'goods-in'],
      ['OUT-1', 'dispatch'],
      ['OUT-2', 'dispatch'],
      ['OUT-3', 'dispatch'],
      ['BULK-1', 'bulk'],
      ['BULK-2', 'bulk'],
      ['BULK-3', 'bulk'],
      ['COLD-1', 'cold'],
      ['COLD-2', 'cold'],
      ['LOCK-1', 'locked'],
      ['BACK-1', 'returns'],
      ['BACK-2', 'returns'],
    ] as const
  ).map(([name, zone], index) => ({
    name,
    zone,
    column: (index % 7) + 1,
    row: index < 7 ? 1 : 6,
  }));
  const shops = CITIES.map(({ name }, index) => ({
    name: `SHOP-${name
      .replace(/[^A-Za-z]/g, '')
      .slice(0, 4)
      .toUpperCase()}`,
    zone: 'shop' as const,
    storeId: `demo:${index + 1}`,
    column: 1,
    row: 1,
  }));
  return [...shelves, ...special, ...shops].map((shelf, index) => ({
    ...shelf,
    id: `demo:${index + 1}`,
  }));
}

/** Every item has a place in the warehouse, and some of them are in the shops too. */
export function makeWarehouse(
  company: MakeCompany,
  items: readonly WorldItem[],
  orders: readonly WorldPurchaseOrder[],
  chance: Chance,
): {
  readonly places: readonly WorldPlace[];
  readonly stock: readonly WorldStock[];
} {
  const shelves = makeShelves(company);
  const shops = shelves.filter(
    ({ zone, storeId }) =>
      zone === 'shop' && Number(storeId?.slice(5)) <= OPEN_STORES,
  );
  const onOrder = (itemId: string) =>
    orders
      .filter(
        ({ status }) => status === 'ordered' || status === 'partly-received',
      )
      .flatMap(({ lines }) => lines)
      .filter((line) => line.itemId === itemId)
      .reduce((sum, { quantity, received }) => sum + quantity - received, 0);

  const inWarehouse = items.map((item, index): Omit<WorldStock, 'id'> => {
    const status = STANDS[index % STANDS.length];
    const isScarce = item.cost.amount > 2_000;
    const reorderAt = isScarce ? 1 : chance.between(2, 5) * 2;
    const reorderTo = reorderAt * 5;
    const quantity =
      status === 'written-off'
        ? 0
        : index % 5 === 3
          ? chance.between(0, reorderAt)
          : chance.between(reorderAt + 1, reorderTo);
    return {
      itemId: item.id,
      placeId: shelves[index % 36].id,
      status,
      quantity,
      reserved:
        status === 'available' ? Math.min(quantity, chance.between(0, 3)) : 0,
      onOrder: onOrder(item.id),
      reorderAt,
      reorderTo,
      cost: item.cost,
    };
  });
  const inShops = shops.flatMap(({ id: placeId, storeId }) =>
    chance.some(items, 18).map(
      (item): Omit<WorldStock, 'id'> => ({
        itemId: item.id,
        placeId,
        storeId,
        status: 'available',
        quantity: chance.between(0, 8),
        reserved: 0,
        onOrder: 0,
        reorderAt: 2,
        reorderTo: 8,
        cost: item.cost,
      }),
    ),
  );
  const stock = [...inWarehouse, ...inShops].map((one, index) => ({
    ...one,
    id: `demo:${index + 1}`,
  }));

  const places = shelves.map((shelf, index) => {
    const used = stock
      .filter(({ placeId }) => placeId === shelf.id)
      .reduce((sum, { quantity }) => sum + quantity, 0);
    // One in nine is full to the top.
    return {
      ...shelf,
      used,
      capacity:
        used && index % 9 === 4
          ? used
          : Math.ceil((used + chance.between(10, 60)) / 20) * 20,
    };
  });
  return { places, stock };
}
/** One in twenty isn't for sale right now. */
const STANDS = [
  ...Array.from({ length: 12 }, () => 'available' as const),
  'checking',
  ...Array.from({ length: 12 }, () => 'available' as const),
  'blocked',
  ...Array.from({ length: 6 }, () => 'available' as const),
  'written-off',
] as const;
