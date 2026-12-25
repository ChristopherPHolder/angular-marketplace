import {
  anyNumber,
  defineOptions,
  oneOf,
  text,
} from '@marketplace/core/configuration/util';
import { KIND_LABELS } from '@marketplace/records/kinds/data-access';
import { RECORD_OPTIONS } from '@marketplace/records/parts/util';

export const RECORD_PROGRESS = defineOptions({
  kind: oneOf(KIND_LABELS, 'What to count', 'task'),
  title: text('How far we are', 'Heading'),
  done: text('', 'Status of those that count, all of them without one'),
  sum: text('', 'Field to add up, instead of counting them'),
  from: text('', 'Field with the first day, to add up days'),
  until: text('', 'Field with the last day'),
  whole: text('', 'Field that adds up to what it takes'),
  target: anyNumber(
    { standard: 0, min: 0, max: 10_000_000 },
    'What it takes, 0 for all of them',
  ),
  reached: text('done', 'What is reached is called'),
  open: text('to go', 'What is missing is called'),
  ...RECORD_OPTIONS,
});
