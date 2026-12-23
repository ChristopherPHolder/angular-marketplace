import {
  defineOptions,
  text,
  yesNo,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';

export const SIZE_CONVERTER = defineOptions({
  title: heading('What is that in your sizes?'),
  field: text('size-table', 'Field with a table of sizes'),
  size: text('size', 'Field with the size of this one'),
  remembers: yesNo(true, 'People can keep their usual size'),
  whenEmpty: whenEmpty(),
});

export const sizeConverterSettings = settingsOf(SIZE_CONVERTER);
