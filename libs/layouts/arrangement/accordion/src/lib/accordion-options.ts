import {
  defineOptions,
  oneOf,
  wholeNumber,
  yesNo,
} from '@marketplace/core/layout/util';

export const ACCORDION_OPTIONS = defineOptions({
  openFirst: yesNo(true, 'Start with the first part open'),
  several: yesNo(false, 'Keep other parts open when one opens'),
  look: oneOf(['lines', 'cards'], 'Look'),
  columns: wholeNumber({ standard: 1, min: 1, max: 2 }, 'Columns'),
  headingLevel: wholeNumber(
    { standard: 3, min: 2, max: 6 },
    'Level of the headings',
  ),
});
