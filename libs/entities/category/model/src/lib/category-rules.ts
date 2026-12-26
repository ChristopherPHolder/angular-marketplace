import type { Category } from './category';

/** From the top down to this one, for breadcrumbs. */
export function categoryTrail(
  category: Category,
  all: readonly Category[],
): readonly Category[] {
  const trail = [category];
  for (;;) {
    const parent = all.find(({ id }) => id === trail[0].parentId);
    // A category can't be above itself, whatever somebody entered.
    if (!parent || trail.includes(parent)) return trail;
    trail.unshift(parent);
  }
}

/** The ones directly below, or at the top without an id. */
export function childCategories(
  all: readonly Category[],
  parentId?: string,
): readonly Category[] {
  return all
    .filter((one) => one.parentId === parentId && one.status === 'visible')
    .sort((one, other) => one.position - other.position);
}
