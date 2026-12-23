import {
  SegmentCard,
  SegmentHighlight,
  SegmentInspector,
  SegmentLabel,
  SegmentRow,
  SegmentTile,
  SegmentWays,
} from '@marketplace/entities/segment/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws segments. */
export const segmentViews: RecordViews = {
  input: 'segment',
  inputs: 'segments',
  ways: SegmentWays,
  row: SegmentRow,
  card: SegmentCard,
  label: SegmentLabel,
  inspector: SegmentInspector,
  looks: [SegmentLabel, SegmentHighlight, SegmentCard, SegmentTile],
};
