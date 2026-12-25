import { pagesOf } from '@marketplace/core/kinds/feature';
import { ApprovalsStore } from '@marketplace/product-data/approvals/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** A second look before it goes out. */
export const routes = pagesOf(
  {
    domain: 'product-data/approvals',
    access: 'permission',
    store: ApprovalsStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'items-to-approve',
      title: 'Items to approve',
      intro: 'Finished items that wait for your yes.',
      always: { status: 'review' },
    },
    {
      page: 'detail',
      name: 'approve-an-item',
      title: 'Approve an item',
    },
  ],
);
