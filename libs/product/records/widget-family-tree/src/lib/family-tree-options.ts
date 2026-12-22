import {
  defineOptions,
  text,
  wholeNumber,
  yesNo,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';

export const FAMILY_TREE = defineOptions({
  title: heading('Family tree'),
  field: text(
    'ancestors',
    'Field with a table: name, whose parent, as what, and anything else',
  ),
  generations: wholeNumber(
    { standard: 3, min: 1, max: 8 },
    'How many generations at first',
  ),
  showsRepeats: yesNo(true, 'Point out who is in it more than once'),
  whenEmpty: whenEmpty(),
});

export const familyTreeSettings = settingsOf(FAMILY_TREE);
