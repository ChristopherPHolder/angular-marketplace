import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { GuideSource } from '@marketplace/entities/guide/contract';
import {
  Guide,
  GuideDraft,
  canGuideBecome,
  guideTitle,
  selectGuides,
} from '@marketplace/entities/guide/model';

import { makeGuides } from './make-guides';

/** Guides that live in memory. What people change stays until the server stops. */
export function createDemoGuideSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): GuideSource {
  const demo = connection.market(market);

  const settle = (item: Guide): Guide => ({
    ...item,
    publishedAt:
      item.publishedAt ??
      (item.status === 'published' ? demo.at(0) : undefined),
  });
  const table = demo.table<Guide>('guide', guideTitle, (start, chance) =>
    makeGuides(start, chance).map(settle),
  );

  return demoSource<Guide, GuideDraft, Guide>({
    label: 'guide',
    table,
    select: selectGuides,
    begin: (draft, id) => ({ status: 'draft', views: 0, ...draft, id }),
    settle,

    canBecome: canGuideBecome,
  });
}
