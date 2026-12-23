import {
  defineOptions,
  text,
  wholeNumber,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';

export const MEDIA_PICKER = defineOptions({
  title: text('Find a file', 'Heading'),
  folder: text('', 'Only from this folder. Leave it empty for all of them'),
  count: wholeNumber({ standard: 6, min: 2, max: 24 }, 'How many at once'),
});

export const mediaPickerSettings = settingsOf(MEDIA_PICKER);
