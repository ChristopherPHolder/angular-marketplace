import {
  defineOptions,
  text,
  yesNo,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, lines, whenEmpty } from '@marketplace/product/basics/util';

const FEATURE = defineOptions({
  name: text('', 'Word'),
  means: text('', 'What it means'),
  group: text('', 'Group'),
});

export const FEATURE_TAGS = defineOptions({
  title: heading('Features'),
  field: text('features', 'Field that holds the words'),
  known: lines(FEATURE, 'Words with an explanation or a group'),
  showsMissing: yesNo(false, 'Also show the known ones it doesn’t have'),
  whenEmpty: whenEmpty(),
});

export const featureTagsSettings = settingsOf(FEATURE_TAGS);
