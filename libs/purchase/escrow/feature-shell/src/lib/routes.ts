import { pagesOf } from '@marketplace/core/kinds/feature';
import { EscrowStore } from '@marketplace/purchase/escrow/data-access';
import { PAYMENT_VIEWS } from '@marketplace/entities/payment/ui';

/** Money that waits until both sides are happy. */
export const routes = pagesOf(
  {
    domain: 'purchase/escrow',
    access: 'signed-in',
    store: EscrowStore,
    views: PAYMENT_VIEWS,
    oneByOne: true,
  },
  [
    {
      page: 'list',
      name: 'escrow-status',
      title: 'Escrow status',
      intro: 'Money we hold until both sides are happy.',
    },
  ],
);
