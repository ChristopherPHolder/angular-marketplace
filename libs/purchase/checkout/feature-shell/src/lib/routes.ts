import { pagesOf } from '@marketplace/core/kinds/feature';
import {
  CheckoutStore,
  needsAccount,
} from '@marketplace/purchase/checkout/data-access';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';

/** From a full bag to a paid order. */
export const routes = pagesOf(
  {
    domain: 'purchase/checkout',
    store: CheckoutStore,
    views: ORDER_VIEWS,
    actions: [
      { name: 'transport.quote', label: 'Have it delivered', icon: 'truck' },
    ],
  },
  [
    {
      page: 'own',
      name: 'checkout',
      title: 'Checkout',
      signedIn: needsAccount,
      isCalm: true,
      load: async () =>
        (await import('@marketplace/purchase/checkout/feature-checkout'))
          .CheckoutPage,
    },
    {
      page: 'own',
      name: 'pay-an-order',
      title: 'Pay an order',
      needsId: true,
      signedIn: true,
      isCalm: true,
      load: async () =>
        (await import('@marketplace/purchase/checkout/feature-pay-an-order'))
          .PayAnOrderPage,
    },
    {
      page: 'own',
      name: 'guest-order',
      title: 'Your order',
      load: async () =>
        (await import('@marketplace/purchase/checkout/feature-guest-order'))
          .GuestOrderPage,
    },
    {
      page: 'detail',
      name: 'confirmation',
      title: 'Confirmation',
      isEnd: true,
    },
  ],
);
