import type { Segment, SegmentCondition } from './segment';
import { SEGMENT_MATCH_OPTIONS, SEGMENT_STATUSES } from './segment-options';
import { listOf, moment, number, object, oneOf, text } from './readers';

const readSegmentCondition = object<SegmentCondition>(
  {
    fact: text,
    compare: text,
    value: text,
  },
  {},
);

const read = object<Segment>(
  {
    id: text,
    status: oneOf(SEGMENT_STATUSES),
    name: text,
    match: oneOf(SEGMENT_MATCH_OPTIONS),
    conditions: listOf(readSegmentCondition),
    size: number,
    ownerId: text,
    ownerName: text,
    updatedAt: moment,
  },
  {
    description: text,
    sizeBefore: number,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readSegment(value: unknown): Segment | undefined {
  return read(value);
}
