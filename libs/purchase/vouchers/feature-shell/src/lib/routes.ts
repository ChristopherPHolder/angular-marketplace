import { pagesOf } from '@marketplace/core/kinds/feature';
import { VouchersStore } from '@marketplace/purchase/vouchers/data-access';
import { PROMOTION_VIEWS } from '@marketplace/entities/promotion/ui';

/** Codes that make something cheaper. */
export const routes = pagesOf(
  {
    domain: 'purchase/vouchers',
    store: VouchersStore,
    views: PROMOTION_VIEWS,
    oneByOne: true,
    isOnShow: true,
  },
  [
    {
      page: 'list',
      name: 'vouchers',
      title: 'Vouchers',
      intro: 'The codes you can use right now.',
      signedIn: true,
      always: { status: 'active' },
      asCards: true,
    },
  ],
);
