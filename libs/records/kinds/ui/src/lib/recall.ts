import {
  RecallCard,
  RecallHighlight,
  RecallInspector,
  RecallLabel,
  RecallRow,
  RecallWays,
} from '@marketplace/entities/recall/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws recalls. */
export const recallViews: RecordViews = {
  input: 'recall',
  inputs: 'recalls',
  ways: RecallWays,
  row: RecallRow,
  card: RecallCard,
  label: RecallLabel,
  inspector: RecallInspector,
  looks: [RecallLabel, RecallHighlight, RecallCard],
};
