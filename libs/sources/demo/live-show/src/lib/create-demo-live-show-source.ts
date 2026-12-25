import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  LIVE_SHOW_KIND,
  LiveShow,
  LiveShowDraft,
  liveShowProblem,
} from '@marketplace/entities/live-show/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { LiveShowRecord, makeLiveShows } from './make-live-shows';

/** Live shows that live in memory. What people change stays until the server stops. */
export function createDemoLiveShowSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<LiveShow, LiveShowDraft> {
  const demo = connection.market(market);

  const settle = (item: LiveShowRecord): LiveShow => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.tableOf(LIVE_SHOW_KIND, makeLiveShows, settle);

  return demoSource<LiveShow, LiveShowDraft, LiveShowRecord>({
    kind: LIVE_SHOW_KIND,
    table,
    begin: (draft, id) => ({ status: 'scheduled', viewers: 0, ...draft, id }),
    settle,
    problem: (after) => liveShowProblem(after),
  });
}
