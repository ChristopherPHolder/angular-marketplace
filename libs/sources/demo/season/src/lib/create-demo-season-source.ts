import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Season,
  SEASON_KIND,
  SeasonDraft,
  seasonProblem,
} from '@marketplace/entities/season/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { SeasonRecord, makeSeasons } from './make-seasons';

/** Season tickets that live in memory. What people change stays until the server stops. */
export function createDemoSeasonSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Season, SeasonDraft> {
  const demo = connection.market(market);

  const settle = (item: SeasonRecord): Season => ({
    ...item,
    venueName: demo.nameOf('venue', item.venueId),
  });
  const table = demo.tableOf(SEASON_KIND, makeSeasons, settle);

  return demoSource<Season, SeasonDraft, SeasonRecord>({
    kind: SEASON_KIND,
    table,
    begin: (draft, id) => ({ status: 'draft', sold: 0, ...draft, id }),
    settle,
    problem: (after) => seasonProblem(after),
  });
}
