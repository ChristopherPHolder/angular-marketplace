import {
  defineOptions,
  oneOf,
  text,
} from '@marketplace/core/configuration/util';
import { KIND_LABELS } from '@marketplace/records/kinds/data-access';
import { RECORD_OPTIONS } from '@marketplace/records/parts/util';

export const RECORD_SPOTLIGHT = defineOptions({
  kind: oneOf(KIND_LABELS, 'What to show', 'guide'),
  title: text('Worth a look', 'What stands above its name'),
  words: text('', 'Field with a few words about it'),
  small: text('', 'Field that stands below them'),
  picture: text('', 'Field with its picture'),
  linkLabel: text('Have a look', 'Text of the button'),
  page: text('', 'Page the button leads to, instead of the one about it'),
  ...RECORD_OPTIONS,
});
