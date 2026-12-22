import {
  defineOptions,
  text,
  texts,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, lines, whenEmpty } from '@marketplace/product/basics/util';

const CLASS = defineOptions({
  name: text('', 'Class'),
  means: text('', 'What it means'),
});

export const CLASS_LABEL = defineOptions({
  title: heading('Its class'),
  fields: texts(
    [],
    'Fields that hold a class, or none for every one that does',
  ),
  classes: lines(
    CLASS,
    'Classes, the best first',
    [...'ABCDEFG'].map((name) => ({ name, means: '' })),
  ),
  whenEmpty: whenEmpty(),
});

export const classLabelSettings = settingsOf(CLASS_LABEL);
