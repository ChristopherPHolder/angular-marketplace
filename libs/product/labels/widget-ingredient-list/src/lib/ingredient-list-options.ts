import {
  defineOptions,
  text,
  texts,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, lines, whenEmpty } from '@marketplace/product/basics/util';

const AVOIDED = defineOptions({
  name: text('', 'What people avoid'),
  words: texts([], 'Other words for it'),
});

export const INGREDIENT_LIST = defineOptions({
  title: heading('What goes in it'),
  field: text('ingredients', 'Field that holds everything in it'),
  traces: text('traces', 'Field that holds what may be in it by accident'),
  avoided: lines(AVOIDED, 'What people may want to avoid'),
  whenEmpty: whenEmpty(),
});

export type Avoided = (typeof INGREDIENT_LIST)['standard']['avoided'][number];

export const ingredientListSettings = settingsOf(INGREDIENT_LIST);
