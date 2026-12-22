import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Item } from '@marketplace/entities/item/model';

/** Without what is worked out each time: names and sums that follow from the rest. */
export type ItemRecord = Omit<
  Item,
  'categoryName' | 'missing' | 'completeness'
>;

/** Items on the first day, the same ones every time the server starts. */
export function makeItems(
  demo: DemoStart,
  chance: Chance,
): readonly ItemRecord[] {
  const { items } = demo.world.company;
  return items.map(({ id, name, number, barcode, brand, listing }, index) => {
    const status = chance.weighted({
      approved: 12,
      review: 3,
      draft: 3,
      retired: 2,
    });
    const isFinished = status === 'approved' || status === 'retired';
    const has = (often: number) => chance.happens(isFinished ? 0.95 : often);
    const isPart = listing.goods.motif === 'gear';
    return {
      id,
      name,
      number,
      status,
      kind: isPart
        ? ('part' as const)
        : index % 16 === 11
          ? ('set' as const)
          : ('single' as const),
      barcode: has(0.6) ? barcode : undefined,
      brand: has(0.7) ? brand : undefined,
      // Somebody read it before they said yes.
      description:
        status === 'approved' || has(0.5) ? listing.description : undefined,
      categoryId: listing.categoryId,
      pictures: has(0.6) ? listing.pictures : [],
      price: listing.price,
      weight: has(0.6) ? chance.between(2, 90) * 100 : undefined,
      updatedAt: demo.at(-chance.mostlyLow(0.1, 90)),
    };
  });
}
