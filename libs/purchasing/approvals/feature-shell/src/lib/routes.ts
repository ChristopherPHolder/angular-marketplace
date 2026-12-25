import { pagesOf } from '@marketplace/core/kinds/feature';
import { ApprovalsStore } from '@marketplace/purchasing/approvals/data-access';
import { PURCHASE_ORDER_VIEWS } from '@marketplace/entities/purchase-order/ui';

/** Orders that need a second pair of eyes. */
export const routes = pagesOf(
  {
    domain: 'purchasing/approvals',
    access: 'permission',
    store: ApprovalsStore,
    views: PURCHASE_ORDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'purchases-to-approve',
      title: 'Purchases to approve',
      intro: 'Waiting for your yes, the oldest first.',
      always: { status: 'waiting' },
    },
    {
      page: 'detail',
      name: 'approve-a-purchase',
      title: 'Approve a purchase',
    },
  ],
);
