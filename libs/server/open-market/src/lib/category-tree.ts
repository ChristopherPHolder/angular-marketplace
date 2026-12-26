import { Item } from '@marketplace/server/http';

/** A category and everything below it: who opens "Shoes" wants the boots too. */
export function familyOf(
  categories: readonly Item[],
  id: string,
): ReadonlySet<string> {
  const family = new Set([id]);
  // A set also visits what is added on the way.
  for (const parent of family) {
    for (const category of categories) {
      if (category['parentId'] === parent) family.add(category.id);
    }
  }
  return family;
}

/** What is sold keeps its page, but nobody finds it any more. */
const CAN_BE_FOUND: readonly unknown[] = ['live', 'reserved'];

/** With as many listings as somebody finds who opens it. */
export function countListings(
  shown: readonly Item[],
  categories: readonly Item[],
  listings: readonly Item[],
): Item[] {
  const found = listings.filter(({ status }) => CAN_BE_FOUND.includes(status));
  return shown.map((category) => {
    const family = familyOf(categories, category.id);
    return {
      ...category,
      listings: found.filter((listing) =>
        family.has(listing['categoryId'] as string),
      ).length,
    };
  });
}
