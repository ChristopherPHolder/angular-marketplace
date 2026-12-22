import { defineOptions, yesNo } from '@marketplace/core/layout/util';

export const FULL_SCREEN_FEED_OPTIONS = defineOptions({
  controls: yesNo(true, 'Buttons for the next and previous result'),
  dim: yesNo(true, 'Shade behind the text over the pictures'),
});
