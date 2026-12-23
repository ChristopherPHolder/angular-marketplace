import {
  PayoutCard,
  PayoutHighlight,
  PayoutInspector,
  PayoutLabel,
  PayoutWays,
} from '@marketplace/entities/payout/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws payouts. */
export const payoutViews: RecordViews = {
  input: 'payout',
  inputs: 'payouts',
  ways: PayoutWays,
  row: PayoutCard,
  card: PayoutCard,
  label: PayoutLabel,
  inspector: PayoutInspector,
  looks: [PayoutLabel, PayoutHighlight, PayoutCard],
};
