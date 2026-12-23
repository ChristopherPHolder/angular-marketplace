import { defineOptions, text } from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';

export const BULK_PRICE = defineOptions({
  title: heading('Cheaper if you take more'),
  one: text('Pieces', 'What people count'),
  note: text('', 'Advice below it, such as what fits on a pallet'),
  whenEmpty: whenEmpty(),
});

export const bulkPriceSettings = settingsOf(BULK_PRICE);
