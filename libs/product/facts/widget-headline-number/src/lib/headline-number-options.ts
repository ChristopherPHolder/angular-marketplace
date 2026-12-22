import {
  anyNumber,
  defineOptions,
  oneOf,
  text,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, lines, whenEmpty } from '@marketplace/product/basics/util';

const NUMBER = defineOptions({
  field: text('', 'Field that holds the number'),
  name: text('', 'Name, or nothing for the name of the field'),
  usual: anyNumber(
    { standard: 0, min: 0, max: 1e9 },
    'What is usual for others, or 0',
  ),
  better: oneOf(
    { more: 'More', less: 'Less', neither: 'Neither' },
    'What is better',
    'neither',
  ),
});

export const HEADLINE_NUMBER = defineOptions({
  title: heading(''),
  numbers: lines(NUMBER, 'Numbers, the most important first'),
  whenEmpty: whenEmpty(),
});

export const headlineNumberSettings = settingsOf(HEADLINE_NUMBER);
