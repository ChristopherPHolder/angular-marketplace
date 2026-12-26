import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Recall,
  RECALL_KIND,
  RecallDraft,
  recallProblem,
} from '@marketplace/entities/recall/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { RecallRecord, makeRecalls } from './make-recalls';

/** Recalls that live in memory. What people change stays until the server stops. */
export function createDemoRecallSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Recall, RecallDraft> {
  const demo = connection.market(market);

  const settle = (item: RecallRecord, now: string): Recall => ({
    ...item,
    itemName: demo.nameOf('item', item.itemId),
    ownerName: item.ownerId ? demo.nameOf('user', item.ownerId) : undefined,
    startedAt: item.startedAt ?? (item.status === 'open' ? now : undefined),
  });
  const table = demo.tableOf(RECALL_KIND, makeRecalls, settle);

  return demoSource<Recall, RecallDraft, RecallRecord>({
    kind: RECALL_KIND,
    table,
    begin: (draft, id) => {
      const number = Number(id.slice('demo:'.length));
      return {
        status: 'draft',
        number: `R-${400 + number}`,
        returned: 0,
        ...draft,
        id,
      };
    },
    settle,
    problem: (after) => recallProblem(after),
  });
}
