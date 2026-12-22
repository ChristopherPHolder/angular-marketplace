import {
  anyNumber,
  defineOptions,
  text,
  yesNo,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';

const ANY = { standard: 0, min: -1e9, max: 1e9 };

export const SUITABLE_RANGE = defineOptions({
  title: heading('Who and what it suits'),
  field: text('suits', 'Field that holds the range'),
  best: text('', 'Field that holds the range where it is at its best'),
  from: anyNumber(ANY, 'Where the scale starts'),
  to: anyNumber(ANY, 'Where the scale ends, or 0 for a bit beyond the range'),
  unit: text('', 'Unit, when the field has none'),
  asks: yesNo(false, 'People can check their own number'),
  question: text('Yours', 'What to ask them'),
  whenEmpty: whenEmpty(),
});

export const suitableRangeSettings = settingsOf(SUITABLE_RANGE);
