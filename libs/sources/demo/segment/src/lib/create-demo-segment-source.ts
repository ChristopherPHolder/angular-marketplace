import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { SegmentSource } from '@marketplace/entities/segment/contract';
import {
  Segment,
  SegmentDraft,
  canSegmentBecome,
  segmentTitle,
  selectSegments,
  segmentProblem,
} from '@marketplace/entities/segment/model';

import { SegmentRecord, makeSegments, sizeOf } from './make-segments';

/** Segments that live in memory. What people change stays until the server stops. */
export function createDemoSegmentSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): SegmentSource {
  const demo = connection.market(market);

  const settle = (item: SegmentRecord): Segment => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
    size: sizeOf(demo, item),
    updatedAt: item.updatedAt ?? demo.at(0),
  });
  const table = demo.table<Segment>('segment', segmentTitle, (start, chance) =>
    makeSegments(start, chance).map(settle),
  );

  return demoSource<Segment, SegmentDraft, SegmentRecord>({
    label: 'segment',
    table,
    select: selectSegments,
    begin: (draft, id) => ({
      status: 'draft',
      updatedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),

    canBecome: canSegmentBecome,
    problem: (after) => segmentProblem(after),
  });
}
