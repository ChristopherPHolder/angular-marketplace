import {
  defineOptions,
  text,
  texts,
  yesNo,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';

export const WHAT_IS_INCLUDED = defineOptions({
  title: heading('What you get'),
  field: text('included', 'Field with everything that belongs to it'),
  expected: texts([], 'What people expect, so that nobody misses it later'),
  showsShare: yesNo(false, 'Say how complete it is'),
  offersSearch: yesNo(true, 'Help to find what is missing'),
  whenEmpty: whenEmpty(),
});

export const whatIsIncludedSettings = settingsOf(WHAT_IS_INCLUDED);
