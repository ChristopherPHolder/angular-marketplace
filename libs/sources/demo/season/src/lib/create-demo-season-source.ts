import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { SeasonSource } from '@marketplace/entities/season/contract';
import {
  Season,
  SeasonDraft,
  canSeasonBecome,
  seasonTitle,
  selectSeasons,
  seasonProblem,
} from '@marketplace/entities/season/model';

import { SeasonRecord, makeSeasons } from './make-seasons';

/** Season tickets that live in memory. What people change stays until the server stops. */
export function createDemoSeasonSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): SeasonSource {
  const demo = connection.market(market);

  const settle = (item: SeasonRecord): Season => ({
    ...item,
    venueName: demo.nameOf('venue', item.venueId),
  });
  const table = demo.table<Season>('season', seasonTitle, (start) =>
    makeSeasons(start).map(settle),
  );

  return demoSource<Season, SeasonDraft, SeasonRecord>({
    label: 'season ticket',
    table,
    select: selectSeasons,
    begin: (draft, id) => ({ status: 'draft', sold: 0, ...draft, id }),
    settle,

    canBecome: canSeasonBecome,
    problem: (after) => seasonProblem(after),
  });
}
