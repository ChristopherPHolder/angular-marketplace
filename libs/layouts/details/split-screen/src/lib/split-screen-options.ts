import {
  defineOptions,
  oneOf,
  wholeNumber,
} from '@marketplace/core/layout/util';

export const SPLIT_SCREEN_OPTIONS = defineOptions({
  mediaSide: oneOf(['start', 'end'], 'Side of the pictures on large screens'),
  mediaShare: wholeNumber(
    { standard: 50, min: 35, max: 65, step: 5 },
    'Share of the pictures on large screens, in percent',
  ),
});
