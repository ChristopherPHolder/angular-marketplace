import { KindViews } from '@marketplace/core/kinds/util';
import { Segment, SEGMENT_KIND } from '@marketplace/entities/segment/model';
import { SegmentHighlight } from './segment-highlight/segment-highlight';

/** What only segments have, for the views and pages that all kinds share. */
export const SEGMENT_VIEWS: KindViews<Segment> = {
  kind: SEGMENT_KIND,
  highlight: SegmentHighlight,
};
