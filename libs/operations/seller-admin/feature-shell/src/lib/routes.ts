import { pagesOf } from '@marketplace/core/kinds/feature';
import { SellerAdminStore } from '@marketplace/operations/seller-admin/data-access';
import { SELLER_VIEWS } from '@marketplace/entities/seller/ui';

/** Looking after sellers. */
export const routes = pagesOf(
  {
    domain: 'operations/seller-admin',
    access: 'permission',
    isAlwaysOn: true,
    store: SellerAdminStore,
    views: SELLER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'sellers',
      title: 'Sellers',
      intro: 'Everyone who sells here.',
    },
    {
      page: 'detail',
      name: 'seller-review',
      title: 'Seller review',
    },
  ],
);
