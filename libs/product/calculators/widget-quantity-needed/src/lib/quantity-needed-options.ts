import {
  anyNumber,
  defineOptions,
  text,
  texts,
  yesNo,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';
import { questions } from '@marketplace/product/calculators/util';

export const QUANTITY_NEEDED = defineOptions({
  title: heading('How many do you need?'),
  asks: questions(),
  multiplies: texts([], 'Questions that are multiplied, such as length, width'),
  subtracts: text('', 'Question whose answer is taken away, such as windows'),
  spare: text('', 'Question that asks how many percent more to take'),
  field: text('', 'Field that says how much one is enough for'),
  enoughFor: anyNumber(
    { standard: 0, min: 0, max: 1e9 },
    'How much one is enough for, when no field says it',
  ),
  unit: text('', 'Unit of what is needed, such as m²'),
  needed: text('Together', 'What the amount is called'),
  one: text('Packs', 'What they are sold in'),
  takes: yesNo(true, 'People can take that many with one click'),
  note: text('', 'Advice below it'),
  whenEmpty: whenEmpty(),
});

export const quantityNeededSettings = settingsOf(QUANTITY_NEEDED);
