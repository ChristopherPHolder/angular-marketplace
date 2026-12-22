import {
  anyNumber,
  defineOptions,
  text,
  yesNo,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, lines, whenEmpty } from '@marketplace/product/basics/util';

const STEP = defineOptions({
  name: text('', 'Level'),
  from: anyNumber(
    { standard: 0, min: -1e9, max: 1e9 },
    'Starts at, when the field holds a number',
  ),
  means: text('', 'What it means'),
});

export const LEVEL = defineOptions({
  title: heading('Level'),
  field: text('level', 'Field that holds the level'),
  levels: lines(
    STEP,
    'Levels, the lowest first, or none to take the choices of the field',
  ),
  asks: yesNo(false, 'People can say where they are themselves'),
  whenEmpty: whenEmpty(),
});

export const levelSettings = settingsOf(LEVEL);
