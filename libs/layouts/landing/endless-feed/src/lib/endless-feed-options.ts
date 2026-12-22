import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const ENDLESS_FEED_OPTIONS = defineOptions({
  width: oneOf(['narrow', 'wide'], 'Width of the feed on large screens'),
  backToTop: yesNo(true, 'Offer a way back to the top'),
});
