import {
  TillCard,
  TillHighlight,
  TillInspector,
  TillLabel,
  TillRow,
  TillTile,
  TillWays,
} from '@marketplace/entities/till/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws tills. */
export const tillViews: RecordViews = {
  input: 'till',
  inputs: 'tills',
  ways: TillWays,
  row: TillRow,
  card: TillCard,
  label: TillLabel,
  inspector: TillInspector,
  looks: [TillLabel, TillHighlight, TillCard, TillTile],
};
