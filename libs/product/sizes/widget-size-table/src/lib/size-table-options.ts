import { defineOptions, text } from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';

export const SIZE_TABLE = defineOptions({
  title: heading('Size table'),
  field: text('size-table', 'Field with a table of sizes'),
  size: text('size', 'Field with the size of this one'),
  note: text('', 'A sentence below the table'),
  whenEmpty: whenEmpty(),
});

export const sizeTableSettings = settingsOf(SIZE_TABLE);
