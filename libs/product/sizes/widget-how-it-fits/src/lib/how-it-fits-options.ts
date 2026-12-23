import {
  anyNumber,
  defineOptions,
  text,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, lines, whenEmpty } from '@marketplace/product/basics/util';

const WORD = defineOptions({
  name: text('', 'As sellers and buyers say it'),
  takes: anyNumber(
    { standard: 0, min: -3, max: 3 },
    'How many sizes larger to take. Below 0: smaller',
  ),
});

export const HOW_IT_FITS = defineOptions({
  title: heading('How it fits'),
  field: text('size-table', 'Field with a table of sizes'),
  fit: text('fits-like', 'Field that says how it fits'),
  words: lines(WORD, 'What the words in it mean, the smallest first', [
    { name: 'Smaller', takes: 1 },
    { name: 'True to size', takes: 0 },
    { name: 'Larger', takes: -1 },
  ]),
  people: text('worn-by', 'Field with a table of people who wear it'),
  whenEmpty: whenEmpty(),
});

export const howItFitsSettings = settingsOf(HOW_IT_FITS);
