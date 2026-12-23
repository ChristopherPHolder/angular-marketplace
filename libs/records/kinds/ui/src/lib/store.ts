import {
  StoreCard,
  StoreHighlight,
  StoreInspector,
  StoreLabel,
  StoreRow,
  StoreTile,
  StoreWays,
} from '@marketplace/entities/store/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws stores. */
export const storeViews: RecordViews = {
  input: 'store',
  inputs: 'stores',
  ways: StoreWays,
  row: StoreRow,
  card: StoreCard,
  label: StoreLabel,
  inspector: StoreInspector,
  looks: [StoreLabel, StoreHighlight, StoreCard, StoreTile],
};
