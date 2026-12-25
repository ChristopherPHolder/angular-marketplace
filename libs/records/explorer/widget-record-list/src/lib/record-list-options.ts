import {
  defineOptions,
  listOf,
  oneOf,
  text,
  wholeNumber,
} from '@marketplace/core/configuration/util';
import { KIND_LABELS } from '@marketplace/records/kinds/data-access';
import { COMPARISONS, RECORD_OPTIONS } from '@marketplace/records/parts/util';

/** What only shows once they are here, such as `quantity`, `at most` and `reorderAt`. */
const CONDITION = defineOptions({
  name: text('', 'Field'),
  is: oneOf(COMPARISONS, 'What has to be true'),
  than: text('', 'Number, word or another field'),
});

export const RECORD_LIST = defineOptions({
  kind: oneOf(KIND_LABELS, 'What to list', 'order'),
  title: text('Latest', 'Heading'),
  as: oneOf(
    {
      rows: 'Below each other',
      grid: 'Cards beside each other',
      tiles: 'Small tiles beside each other',
      'large-tiles': 'Large tiles',
      mosaic: 'Tiles of different sizes',
      masonry: 'Cards of different heights',
      wall: 'A wall of pictures',
      carousel: 'Cards to go through',
      table: 'A table',
    },
    'How they stand',
  ),
  count: wholeNumber({ standard: 6, min: 1, max: 24 }, 'How many at most'),
  where: listOf(CONDITION, 'And only where', {
    item: 'Condition {number}',
    add: 'Add a condition',
    remove: 'Remove this condition',
  }),
  all: text('', 'Page with all of them'),
  allLabel: text('See all', 'Text of the link to all of them'),
  ...RECORD_OPTIONS,
});
