import {
  anyNumber,
  defineOptions,
  text,
  wholeNumber,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, lines, whenEmpty } from '@marketplace/product/basics/util';

const POINT = defineOptions({
  field: text('', 'Field that holds how much'),
  name: text('', 'Name, or nothing for the name of the field'),
  opposite: text('', 'What none of it is called, such as “dry” for sweet'),
  usual: anyNumber(
    { standard: 0, min: 0, max: 1000 },
    'What is usual for others, or 0',
  ),
});

export const PROFILE = defineOptions({
  title: heading('What it is like'),
  points: lines(POINT, 'What it is made of'),
  most: wholeNumber({ standard: 10, min: 2, max: 1000 }, 'The most of each'),
  whenEmpty: whenEmpty(),
});

export const profileSettings = settingsOf(PROFILE);
