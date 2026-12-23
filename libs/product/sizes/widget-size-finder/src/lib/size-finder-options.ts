import {
  defineOptions,
  text,
  yesNo,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';

export const SIZE_FINDER = defineOptions({
  title: heading('Which size is for you?'),
  field: text('size-table', 'Field with a table of sizes'),
  asksWish: yesNo(true, 'Ask whether they like it close or loose'),
  linksToPage: yesNo(true, 'Link to the page that explains how to measure'),
  whenEmpty: whenEmpty(),
});

export const sizeFinderSettings = settingsOf(SIZE_FINDER);
