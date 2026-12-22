import { defineOptions, oneOf, text } from '@marketplace/core/layout/util';

export const MAGAZINE_OPTIONS = defineOptions({
  extraTitle: text('More stories', 'Title above the smaller stories'),
  lead: oneOf(['start', 'end'], 'Side of the cover story'),
});
