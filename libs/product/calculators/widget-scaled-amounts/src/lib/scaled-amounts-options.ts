import {
  anyNumber,
  defineOptions,
  text,
  yesNo,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';

const COUNT = { min: 0.001, max: 1e6 };

export const SCALED_AMOUNTS = defineOptions({
  title: heading('How much of everything?'),
  field: text('', 'Field with the amounts'),
  name: text('', 'Its column with the name, or nothing for the first'),
  amount: text('', 'Its column with the amount, or nothing for the next'),
  countField: text('', 'Field that says how many the amounts are for'),
  count: anyNumber(
    { ...COUNT, standard: 1 },
    'How many they are for, when no field says it',
  ),
  asks: text('For how many?', 'Question'),
  unit: text('', 'Unit of the answer, such as liters'),
  step: anyNumber({ ...COUNT, standard: 1 }, 'In steps of'),
  most: anyNumber({ ...COUNT, standard: 100 }, 'At most'),
  asksWhatIsThere: yesNo(
    true,
    'People can say how much they have of one thing instead',
  ),
  note: text('', 'What to mind when it gets a lot more or less'),
  whenEmpty: whenEmpty(),
});

export const scaledAmountsSettings = settingsOf(SCALED_AMOUNTS);
