import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const GALLERY_FIRST_OPTIONS = defineOptions({
  height: oneOf(['half', 'tall', 'full'], 'Height of the pictures', 'tall'),
  stickyBar: yesNo(
    false,
    'Keep name and buttons in view on large screens, which takes few facts',
  ),
});
