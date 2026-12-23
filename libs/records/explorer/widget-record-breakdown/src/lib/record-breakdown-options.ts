import {
  defineOptions,
  oneOf,
  text,
  wholeNumber,
} from '@marketplace/core/configuration/util';
import { KIND_LABELS } from '@marketplace/records/kinds/data-access';

export const RECORD_BREAKDOWN = defineOptions({
  kind: oneOf(KIND_LABELS, 'What to count', 'order'),
  title: text('At a glance', 'Heading'),
  empty: text('Nothing here yet', 'What to say when there are none'),
  by: text('status', 'Field that makes the groups'),
  sum: text('', 'Field to add up, instead of counting them'),
  partLabel: text('Group', 'What a group is called'),
  valueLabel: text('Number', 'What the numbers are called'),
  count: wholeNumber(
    { standard: 6, min: 1, max: 20 },
    'How many groups at most',
  ),
  whenEmpty: oneOf(['hide', 'say'], 'When there is nothing to show'),
});
