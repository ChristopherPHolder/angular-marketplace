import {
  defineOptions,
  listOf,
  oneOf,
  text,
  wholeNumber,
  yesNo,
} from '@marketplace/core/configuration/util';
import { KIND_LABELS } from '@marketplace/records/kinds/data-access';
import { RECORD_OPTIONS } from '@marketplace/records/parts/util';

/** Such as `open`, called `Waiting to be started`. */
const GROUP = defineOptions({
  value: text('', 'Value in the records'),
  label: text('', 'What to call it'),
});

export const RECORD_BREAKDOWN = defineOptions({
  kind: oneOf(KIND_LABELS, 'What to count', 'order'),
  title: text('At a glance', 'Heading'),
  by: text('status', 'Field that makes the groups'),
  sum: text('', 'Field to add up, instead of counting them'),
  names: listOf(GROUP, 'Only these groups, with words of their own', {
    item: 'Group {number}',
    add: 'Add a group',
    remove: 'Remove this group',
  }),
  partLabel: text('Group', 'What a group is called'),
  valueLabel: text('Number', 'What the numbers are called'),
  as: oneOf({ table: 'The largest first', line: 'A line' }, 'How they stand'),
  shares: yesNo(false, 'Say how much of the whole each is'),
  count: wholeNumber(
    { standard: 6, min: 1, max: 20 },
    'How many groups at most',
  ),
  ...RECORD_OPTIONS,
});
