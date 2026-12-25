import { pagesOf } from '@marketplace/core/kinds/feature';
import { CouponsStore } from '@marketplace/marketing/coupons/data-access';
import { PROMOTION_VIEWS } from '@marketplace/entities/promotion/ui';

/** Codes that take something off the price. */
export const routes = pagesOf(
  {
    domain: 'marketing/coupons',
    access: 'permission',
    store: CouponsStore,
    views: PROMOTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'coupon-codes',
      title: 'Coupon codes',
      intro: 'Every code, how often it was used, and until when it counts.',
    },
    {
      page: 'detail',
      name: 'coupon',
      title: 'Coupon',
    },
    {
      page: 'create',
      name: 'create-coupons',
      title: 'Create coupons',
      intro: 'Say until when. A code without an end gets forgotten.',
      submit: 'Create the coupon',
      done: 'The coupon exists. It works from its first day.',
    },
  ],
);
