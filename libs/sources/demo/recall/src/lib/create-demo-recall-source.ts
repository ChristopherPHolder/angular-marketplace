import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { RecallSource } from '@marketplace/entities/recall/contract';
import {
  Recall,
  RecallDraft,
  canRecallBecome,
  recallTitle,
  selectRecalls,
  recallProblem,
} from '@marketplace/entities/recall/model';

import { RecallRecord, makeRecalls } from './make-recalls';

/** Recalls that live in memory. What people change stays until the server stops. */
export function createDemoRecallSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): RecallSource {
  const demo = connection.market(market);

  const settle = (item: RecallRecord): Recall => ({
    ...item,
    itemName: demo.nameOf('item', item.itemId),
    ownerName: item.ownerId ? demo.nameOf('user', item.ownerId) : undefined,
    startedAt:
      item.startedAt ?? (item.status === 'open' ? demo.at(0) : undefined),
  });
  const table = demo.table<Recall>('recall', recallTitle, (start, chance) =>
    makeRecalls(start, chance).map(settle),
  );

  return demoSource<Recall, RecallDraft, RecallRecord>({
    label: 'recall',
    table,
    select: selectRecalls,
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

    canBecome: canRecallBecome,
    problem: (after) => recallProblem(after),
  });
}
