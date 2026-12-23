import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Catalog } from '@marketplace/entities/catalog/model';

/** Without what is worked out each time: names that follow from the rest. */
export type CatalogRecord = Omit<Catalog, 'companyName'>;

/** Catalogs on the first day, the same ones every time the server starts. */
export function makeCatalogs(
  demo: DemoStart,
  chance: Chance,
): readonly CatalogRecord[] {
  return count(60, (number) => {
    const first = chance.between(0, demo.world.listings.length - 6);
    return {
      id: `demo:${number}`,
      name: `${chance.pick(['Spring collection', 'Office basics', 'Spare parts', 'For schools'])} ${number}`,
      status: chance.weighted({ draft: 2, published: 6, archived: 1 }),
      summary: chance.happens(0.6) ? 'What sells all year.' : undefined,
      companyId: chance.happens(0.5)
        ? chance.pick(demo.world.company.companies).id
        : undefined,
      listingIds: demo.world.listings
        .slice(first, first + chance.between(2, 6))
        .map(({ id }) => id),
      language: chance.weighted({ en: 3, de: 2, es: 1 }),
      updatedAt: demo.at(-chance.between(0, 90)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
