import {
  defineOptions,
  oneOf,
  text,
  wholeNumber,
  yesNo,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';

export const DATED_LOG = defineOptions({
  title: heading('What happened so far'),
  field: text('history', 'Field with a table, a line for every time'),
  when: text('', 'Its column with the day, or nothing for the first one'),
  what: text('', 'Its column with what happened, or nothing for the first one'),
  order: oneOf(
    { newest: 'The newest first', oldest: 'The oldest first' },
    'Order',
  ),
  gapMonths: wholeNumber(
    { standard: 0, min: 0, max: 600 },
    'Point out when nothing was written for this many months, or 0',
  ),
  grows: yesNo(false, 'Its number can only grow, so point out when it doesn’t'),
  first: wholeNumber({ standard: 5, min: 1, max: 60 }, 'How many at first'),
  whenEmpty: whenEmpty(),
});

export type DatedLogOptions = (typeof DATED_LOG)['standard'];

export const datedLogSettings = settingsOf(DATED_LOG);
