import type { Category } from './category';
import type { CategoryStatus } from './category-options';

/** What to call one, in a list or a page title. */
export function categoryTitle(category: Category): string {
  return category.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<CategoryStatus, readonly CategoryStatus[]>> = {
  visible: ['hidden'],
  hidden: ['visible'],
};

const OPEN: readonly CategoryStatus[] = [];

export function nextCategoryStatuses({
  status,
}: Pick<Category, 'status'>): readonly CategoryStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canCategoryBecome(
  { status }: Pick<Category, 'status'>,
  next: CategoryStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isCategoryOpen({ status }: Pick<Category, 'status'>): boolean {
  return OPEN.includes(status);
}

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
