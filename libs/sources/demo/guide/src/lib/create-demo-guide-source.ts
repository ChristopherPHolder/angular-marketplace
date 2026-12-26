import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Guide,
  GUIDE_KIND,
  GuideDraft,
} from '@marketplace/entities/guide/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { makeGuides } from './make-guides';

/** Guides that live in memory. What people change stays until the server stops. */
export function createDemoGuideSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Guide, GuideDraft> {
  const demo = connection.market(market);

  const settle = (item: Guide, now: string): Guide => ({
    ...item,
    publishedAt:
      item.publishedAt ?? (item.status === 'published' ? now : undefined),
  });
  const table = demo.tableOf(GUIDE_KIND, makeGuides, settle);

  return demoSource<Guide, GuideDraft, Guide>({
    kind: GUIDE_KIND,
    table,
    begin: (draft, id) => ({ status: 'draft', views: 0, ...draft, id }),
    settle,
  });
}
