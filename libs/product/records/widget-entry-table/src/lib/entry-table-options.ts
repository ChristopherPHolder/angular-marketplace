import {
  defineOptions,
  text,
  texts,
  wholeNumber,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';

export const ENTRY_TABLE = defineOptions({
  title: heading('The list'),
  field: text('entries', 'Field with a table'),
  sums: texts([], 'Columns to add up'),
  searchFrom: wholeNumber(
    { standard: 10, min: 2, max: 500 },
    'People can search from this many lines on',
  ),
  first: wholeNumber({ standard: 10, min: 1, max: 200 }, 'How many at first'),
  whenEmpty: whenEmpty(),
});

export const entryTableSettings = settingsOf(ENTRY_TABLE);
