import {
  between,
  daysFromStart,
  drawing,
  euros,
  motherOf,
  numbered,
  pick,
  someOf,
} from '@marketplace/core/kinds/testing';

import type { Item } from '@marketplace/entities/item/model';

/** Believable items, the same every time. In a list every one is different. */
export const itemMother = motherOf<Item>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['approved', 'draft', 'review', 'retired'] as const, n),
  name: numbered(
    ['Comet 3', 'Orrin workbench', 'Fennel field kit', 'Harbour lamp'],
    n,
  ),
  number: pick(['N-1001', 'N-1002', 'N-1003'], n),
  barcode:
    n % 4 === 3 ? undefined : pick(['2000000010014', '2000000010021'], n),
  kind: pick(['single', 'set', 'part'] as const, n),
  brand:
    n % 4 === 3 ? undefined : pick(['Velmora', 'Tarnwick', 'Quillstone'], n),
  description:
    n % 4 === 3
      ? undefined
      : pick(
          [
            'Made to be repaired.',
            'Everything you need for a weekend outside.',
          ],
          n,
        ),
  categoryId: `demo:${(n % 7) + 1}`,
  categoryName: pick(['New in', 'Nearly new', 'Under repair', 'Rare finds'], n),
  pictures: Array.from({ length: 3 }, (_, index) => drawing(n + index)),
  price: euros(between(20, 900, n)),
  weight: n % 4 === 3 ? undefined : between(100, 9000, n),
  missing: someOf(['A description', 'A picture', 'A barcode'], n),
  completeness: between(40, 100, n),
  updatedAt: daysFromStart(between(-90, 0, n)),
}));
