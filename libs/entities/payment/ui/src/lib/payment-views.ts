import { KindViews } from '@marketplace/core/kinds/util';
import { Payment, PAYMENT_KIND } from '@marketplace/entities/payment/model';
import { PaymentHighlight } from './payment-highlight/payment-highlight';

/** What only payments have, for the views and pages that all kinds share. */
export const PAYMENT_VIEWS: KindViews<Payment> = {
  kind: PAYMENT_KIND,
  highlight: PaymentHighlight,
};
