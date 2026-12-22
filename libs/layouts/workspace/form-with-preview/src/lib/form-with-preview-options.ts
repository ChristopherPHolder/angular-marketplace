import { defineOptions, oneOf } from '@marketplace/core/layout/util';

export const FORM_WITH_PREVIEW_OPTIONS = defineOptions({
  previewAs: oneOf(['phone', 'desktop'], 'Show the preview as'),
  previewSide: oneOf(
    ['start', 'end'],
    'Side of the preview on large screens',
    'end',
  ),
});
