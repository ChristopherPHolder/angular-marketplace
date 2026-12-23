import {
  SegmentLoader,
  SegmentRepository,
} from '@marketplace/entities/segment/data-access';
import {
  SEGMENT_MATCH_OPTIONS,
  SEGMENT_STATUSES,
  Segment,
  segmentTitle,
} from '@marketplace/entities/segment/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load segments, and what is worth knowing about each. */
export const segmentData = recordData<Segment>({
  loader: SegmentLoader,
  repository: SegmentRepository,
  label: 'Segment',
  failed: 'We couldn’t load the segments',
  titleOf: segmentTitle,
  sort: 'name',
  statuses: SEGMENT_STATUSES,
  choices: { status: SEGMENT_STATUSES, match: SEGMENT_MATCH_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'match', label: 'Who belongs to it', kind: 'choice' },
    { name: 'updatedAt', label: 'Updated', kind: 'date' },
  ],
});
