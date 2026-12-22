import { defineOptions, oneOf } from '@marketplace/core/layout/util';

export const STORY_OPTIONS = defineOptions({
  rhythm: oneOf(
    { calm: 'A lot of room', close: 'Closer together' },
    'Room between the parts',
  ),
  extra: oneOf(
    { dark: 'Dark', tinted: 'Tinted', plain: 'Plain' },
    'Color behind the last part',
  ),
});
