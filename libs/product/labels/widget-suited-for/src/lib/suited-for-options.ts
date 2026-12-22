import {
  defineOptions,
  oneOf,
  text,
  yesNo,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, lines, whenEmpty } from '@marketplace/product/basics/util';

const RULE = defineOptions({
  name: text('', 'What or whom it suits'),
  field: text('', 'Field it depends on'),
  is: oneOf(
    {
      'at-least': 'At least',
      'at-most': 'At most',
      'one-of': 'One of',
      'none-of': 'None of',
    },
    'What the field has to be',
  ),
  than: text('', 'This number, or these words with commas between'),
});

export const SUITED_FOR = defineOptions({
  title: heading('Good for'),
  rules: lines(RULE, 'What it suits, and when. One name can have several'),
  showsOthers: yesNo(true, 'Also show what it doesn’t suit'),
  whenEmpty: whenEmpty(),
});

export type SuitedRule = (typeof SUITED_FOR)['standard']['rules'][number];

export const suitedForSettings = settingsOf(SUITED_FOR);
