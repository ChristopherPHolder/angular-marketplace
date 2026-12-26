import {
  between,
  drawing,
  motherOf,
  numbered,
  pick,
  someOf,
} from '@marketplace/core/kinds/testing';

import type { Category } from '@marketplace/entities/category/model';

/** Believable categories, the same every time. In a list every one is different. */
export const categoryMother = motherOf<Category>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['visible', 'hidden'] as const, n),
  name: numbered(['New in', 'Nearly new', 'Under repair', 'Rare finds'], n),
  path: pick(['new-in', 'nearly-new', 'rare-finds'], n),
  parentId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  parentName:
    n % 4 === 3
      ? undefined
      : pick(['New in', 'Nearly new', 'Under repair', 'Rare finds'], n),
  marketId: `demo:${(n % 7) + 1}`,
  marketName: pick(['Alder Homes', 'Second Orbit', 'Harbour Goods'], n),
  description:
    n % 4 === 3
      ? undefined
      : pick(
          ['Checked, cleaned and ready to go.', 'Hard to find anywhere else.'],
          n,
        ),
  picture: n % 4 === 3 ? undefined : drawing(n),
  types: someOf(['item'], n),
  position: between(1, 60, n),
  listings: between(0, 400, n),
  featured: n % 3 === 0,
}));
