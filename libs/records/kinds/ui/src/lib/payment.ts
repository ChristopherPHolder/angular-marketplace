import {
  PaymentCard,
  PaymentHighlight,
  PaymentInspector,
  PaymentLabel,
  PaymentRow,
  PaymentTile,
  PaymentWays,
} from '@marketplace/entities/payment/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws payments. */
export const paymentViews: RecordViews = {
  input: 'payment',
  inputs: 'payments',
  ways: PaymentWays,
  row: PaymentRow,
  card: PaymentCard,
  label: PaymentLabel,
  inspector: PaymentInspector,
  looks: [PaymentLabel, PaymentHighlight, PaymentCard, PaymentTile],
};
