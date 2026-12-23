import {
  OptionsOf,
  defineOptions,
  listOf,
  oneOf,
  text,
  wholeNumber,
} from '@marketplace/core/configuration/util';
import { KIND_LABELS } from '@marketplace/records/kinds/data-access';

/** Only those with this value in this field, such as `status` and `paid`. */
const FILTER = defineOptions({
  name: text('status', 'Field'),
  value: text('', 'Value'),
});

export const RECORD_LIST = defineOptions({
  kind: oneOf(KIND_LABELS, 'What to list', 'order'),
  title: text('Latest', 'Heading'),
  empty: text('Nothing here yet', 'What to say when there are none'),
  as: oneOf(
    {
      rows: 'Below each other',
      grid: 'Cards beside each other',
      carousel: 'Cards to go through',
      table: 'A table',
    },
    'How they stand',
  ),
  count: wholeNumber({ standard: 6, min: 1, max: 24 }, 'How many at most'),
  sort: text('', 'Field to order by, with - in front for the last one first'),
  filters: listOf(FILTER, 'Only those with', {
    item: 'Condition {number}',
    add: 'Add a condition',
    remove: 'Remove this condition',
  }),
  mine: text('', 'Field that has to name whoever is signed in'),
  link: text('', 'Page about one of them'),
  whenEmpty: oneOf(['hide', 'say'], 'When there is nothing to show'),
});

export type RecordListOptions = OptionsOf<typeof RECORD_LIST>;
