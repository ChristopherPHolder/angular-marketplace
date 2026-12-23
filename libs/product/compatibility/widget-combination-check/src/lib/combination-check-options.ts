import {
  defineOptions,
  text,
  texts,
  wholeNumber,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';

export const COMBINATION_CHECK = defineOptions({
  title: heading('Does it go together?'),
  field: text(
    'combinations',
    'Field with a table: with what, how well, and why',
  ),
  asks: text('What do you want to use it with?', 'Question'),
  good: texts(['yes', 'good'], 'Words in the table that mean it goes well'),
  careful: texts(['careful', 'limited'], 'Words that mean: with care'),
  bad: texts(['no', 'never'], 'Words that mean it doesn’t go'),
  searchFrom: wholeNumber(
    { standard: 12, min: 4, max: 100 },
    'People can search from this many on',
  ),
  whenEmpty: whenEmpty(),
});

export const combinationCheckSettings = settingsOf(COMBINATION_CHECK);
