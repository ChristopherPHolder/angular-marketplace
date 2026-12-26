import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Segment,
  SEGMENT_KIND,
  SegmentDraft,
  segmentProblem,
} from '@marketplace/entities/segment/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { SegmentRecord, makeSegments, sizeOf } from './make-segments';

/** Segments that live in memory. What people change stays until the server stops. */
export function createDemoSegmentSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Segment, SegmentDraft> {
  const demo = connection.market(market);

  const settle = (item: SegmentRecord, now: string): Segment => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
    size: sizeOf(demo, item),
    updatedAt: item.updatedAt ?? now,
  });
  const table = demo.tableOf(SEGMENT_KIND, makeSegments, settle);

  return demoSource<Segment, SegmentDraft, SegmentRecord>({
    kind: SEGMENT_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'draft',
      updatedAt: now,
      ...draft,
      id,
    }),
    settle,
    touch: (item, now) => ({ ...item, updatedAt: now }),

    problem: (after) => segmentProblem(after),
  });
}
