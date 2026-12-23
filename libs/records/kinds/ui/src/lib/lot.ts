import {
  LotCard,
  LotHighlight,
  LotInspector,
  LotLabel,
  LotRow,
  LotTile,
  LotWays,
} from '@marketplace/entities/lot/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws lots. */
export const lotViews: RecordViews = {
  input: 'lot',
  inputs: 'lots',
  ways: LotWays,
  row: LotRow,
  card: LotCard,
  label: LotLabel,
  inspector: LotInspector,
  looks: [LotLabel, LotHighlight, LotCard, LotTile],
};
