import { pagesOf } from '@marketplace/core/kinds/feature';
import { PaymentAdminStore } from '@marketplace/operations/payment-admin/data-access';
import { PAYMENT_VIEWS } from '@marketplace/entities/payment/ui';

/** Looking into payments. */
export const routes = pagesOf(
  {
    domain: 'operations/payment-admin',
    access: 'permission',
    isAlwaysOn: true,
    store: PaymentAdminStore,
    views: PAYMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'payment-lookup',
      title: 'Payment lookup',
      intro: 'Find any payment by its reference.',
    },
  ],
);
