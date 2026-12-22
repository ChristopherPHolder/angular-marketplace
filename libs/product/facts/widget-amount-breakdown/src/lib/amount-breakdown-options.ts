import {
  defineOptions,
  text,
  wholeNumber,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';

export const AMOUNT_BREAKDOWN = defineOptions({
  title: heading('What it is made of'),
  field: text(
    'made-of',
    'Field that holds the parts, as shares or as a table with amounts',
  ),
  whole: text('', 'Field that holds how much there is altogether'),
  smallBelow: wholeNumber(
    { standard: 3, min: 0, max: 50 },
    'Put parts below this many percent together',
  ),
  whenEmpty: whenEmpty(),
});

export const amountBreakdownSettings = settingsOf(AMOUNT_BREAKDOWN);
