import {
  anyNumber,
  defineOptions,
  text,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';

export const COMPARE_WITH_MINE = defineOptions({
  title: heading('Compare it with one you like'),
  field: text('measured', 'Field with a table of its own measures'),
  asks: text(
    'Lay one that fits you flat on a table, and measure it like this',
    'What people should do',
  ),
  near: anyNumber(
    { standard: 1, min: 0.1, max: 20 },
    'How many cm make no difference',
  ),
  whenEmpty: whenEmpty(),
});

export const compareWithMineSettings = settingsOf(COMPARE_WITH_MINE);
