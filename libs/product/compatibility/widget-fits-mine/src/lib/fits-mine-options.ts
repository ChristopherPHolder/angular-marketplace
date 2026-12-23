import {
  defineOptions,
  text,
  yesNo,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, lines, whenEmpty } from '@marketplace/product/basics/util';

const RANGE = defineOptions({
  from: text('', 'Column where it starts'),
  to: text('', 'Column where it ends'),
  fact: text('', 'What has to be between them, such as the year'),
});

export const FITS_MINE = defineOptions({
  title: heading('Does it fit yours?'),
  field: text('fits', 'Field with a table of what it fits'),
  kind: text('', 'What people own, as named under “things”'),
  ranges: lines(RANGE, 'Columns that say from and to'),
  fits: text('It fits {name}', 'When it fits. {name} is what they own'),
  misses: text('It doesn’t fit {name}', 'When it doesn’t'),
  showsAll: yesNo(true, 'Show everything it fits'),
  whenEmpty: whenEmpty(),
});

export const fitsMineSettings = settingsOf(FITS_MINE);
