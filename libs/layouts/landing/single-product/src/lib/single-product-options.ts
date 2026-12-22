import { defineOptions, oneOf } from '@marketplace/core/layout/util';

export const SINGLE_PRODUCT_OPTIONS = defineOptions({
  details: oneOf(['open', 'closed'], 'Details', 'closed'),
  productSide: oneOf(['start', 'end'], 'Side of the product on large screens'),
});
