import {
  anyNumber,
  defineOptions,
  text,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, lines, whenEmpty } from '@marketplace/product/basics/util';
import { questions } from '@marketplace/product/calculators/util';

const CONDITION = defineOptions({
  group: text('', 'What it is about, such as Weather'),
  name: text('', 'How it can be, such as Freezing'),
  percent: anyNumber(
    { standard: 100, min: 1, max: 300 },
    'How many percent of the range are left then',
  ),
});

export const RANGE_BY_CONDITIONS = defineOptions({
  title: heading('How far does it go?'),
  field: text('', 'Field with the range, if there is one'),
  full: text('', 'Or the field with what fits in, such as the tank'),
  uses: text('', 'And the field with what it uses up'),
  per: anyNumber(
    { standard: 1, min: 0.001, max: 1e6 },
    'For how much of the range that is, such as 100 for liters per 100 km',
  ),
  unit: text('km', 'Unit of the range'),
  conditions: lines(CONDITION, 'What it depends on'),
  asks: questions(),
  note: text('', 'Where the numbers come from'),
  whenEmpty: whenEmpty(),
});

export type Condition =
  (typeof RANGE_BY_CONDITIONS)['standard']['conditions'][number];

export const rangeByConditionsSettings = settingsOf(RANGE_BY_CONDITIONS);
