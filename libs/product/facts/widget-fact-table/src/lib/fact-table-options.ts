import {
  defineOptions,
  texts,
  wholeNumber,
  yesNo,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';

export const FACT_TABLE = defineOptions({
  title: heading('At a glance'),
  fields: texts([], 'Fields to show, or none for all of them'),
  first: wholeNumber(
    { standard: 8, min: 2, max: 60 },
    'How many before “Show all”',
  ),
  switchesUnits: yesNo(true, 'People can choose between meters and feet'),
  whenEmpty: whenEmpty(),
});

export const factTableSettings = settingsOf(FACT_TABLE);
