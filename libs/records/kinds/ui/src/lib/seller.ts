import {
  SellerCard,
  SellerHighlight,
  SellerInspector,
  SellerLabel,
  SellerWays,
} from '@marketplace/entities/seller/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws sellers. */
export const sellerViews: RecordViews = {
  input: 'seller',
  inputs: 'sellers',
  ways: SellerWays,
  row: SellerCard,
  card: SellerCard,
  label: SellerLabel,
  inspector: SellerInspector,
  looks: [SellerLabel, SellerHighlight, SellerCard],
};
