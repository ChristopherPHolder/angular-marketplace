import { pagesOf } from '@marketplace/core/kinds/feature';
import { SellersStore } from '@marketplace/listing/sellers/data-access';
import { SELLER_VIEWS } from '@marketplace/entities/seller/ui';

/** Who is behind a listing. */
export const routes = pagesOf(
  {
    domain: 'listing/sellers',
    isAlwaysOn: true,
    store: SellersStore,
    views: SELLER_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'own',
      name: 'seller-profile',
      title: 'Seller profile',
      needsId: true,
      load: async () =>
        (await import('@marketplace/listing/sellers/feature-seller-profile'))
          .SellerProfilePage,
    },
    {
      page: 'list',
      name: 'seller-directory',
      title: 'Seller directory',
      intro: 'Everyone who sells here, with the best rated first.',
      always: { status: 'active' },
      asCards: true,
    },
  ],
);
