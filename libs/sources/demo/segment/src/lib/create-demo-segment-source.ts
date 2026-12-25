import { DataSource } from '@marketplace/core/api/util';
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

  const settle = (item: SegmentRecord): Segment => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
    size: sizeOf(demo, item),
    updatedAt: item.updatedAt ?? demo.at(0),
  });
  const table = demo.tableOf(SEGMENT_KIND, makeSegments, settle);

  return demoSource<Segment, SegmentDraft, SegmentRecord>({
    kind: SEGMENT_KIND,
    table,
    begin: (draft, id) => ({
      status: 'draft',
      updatedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),

    problem: (after) => segmentProblem(after),
  });
}
