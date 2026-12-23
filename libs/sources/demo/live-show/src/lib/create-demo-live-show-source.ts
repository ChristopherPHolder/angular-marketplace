import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { LiveShowSource } from '@marketplace/entities/live-show/contract';
import {
  LiveShow,
  LiveShowDraft,
  canLiveShowBecome,
  liveShowTitle,
  selectLiveShows,
  liveShowProblem,
} from '@marketplace/entities/live-show/model';

import { LiveShowRecord, makeLiveShows } from './make-live-shows';

/** Live shows that live in memory. What people change stays until the server stops. */
export function createDemoLiveShowSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): LiveShowSource {
  const demo = connection.market(market);

  const settle = (item: LiveShowRecord): LiveShow => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.table<LiveShow>(
    'live-show',
    liveShowTitle,
    (start, chance) => makeLiveShows(start, chance).map(settle),
  );

  return demoSource<LiveShow, LiveShowDraft, LiveShowRecord>({
    label: 'live show',
    table,
    select: selectLiveShows,
    begin: (draft, id) => ({ status: 'scheduled', viewers: 0, ...draft, id }),
    settle,

    canBecome: canLiveShowBecome,
    problem: (after) => liveShowProblem(after),
  });
}
