import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { SupplierPrice } from '@marketplace/entities/supplier-price/model';

/** Without what is worked out each time: names that follow from the rest. */
export type SupplierPriceRecord = Omit<
  SupplierPrice,
  'supplierName' | 'itemName'
>;

/** Supplier prices on the first day, the same ones every time the server starts. */
export function makeSupplierPrices(
  demo: DemoStart,
  chance: Chance,
): readonly SupplierPriceRecord[] {
  const { suppliers, items } = demo.world.company;
  return count(150, (number) => {
    const item = items[(number - 1) % items.length];
    const second = number > items.length;
    const supplierId = second
      ? suppliers[number % suppliers.length].id
      : item.supplierId;
    const status = second
      ? chance.weighted({ asked: 2, offered: 4, agreed: 3, ended: 2 })
      : ('agreed' as const);
    return {
      id: `demo:${number}`,
      supplierId,
      itemId: item.id,
      status,
      supplierCode: chance.happens(0.7) ? `S-${1_000 + number}` : undefined,
      price: demo.money(
        Math.max(
          1,
          Math.round(item.cost.amount * (second ? 1 + chance.next() * 0.2 : 1)),
        ),
      ),
      minimumQuantity: chance.pick([1, 5, 10, 25]),
      deliveryDays: chance.between(2, 21),
      preferred: !second,
      validUntil: demo.at(
        status === 'ended' ? -chance.between(1, 90) : chance.between(30, 300),
      ),
      note: chance.happens(0.2) ? 'Cheaper by the pallet.' : undefined,
      updatedAt: demo.at(-chance.mostlyLow(1, 90)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
