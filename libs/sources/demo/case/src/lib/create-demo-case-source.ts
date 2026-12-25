import { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Case, CASE_KIND, CaseDraft } from '@marketplace/entities/case/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { CaseRecord, makeCases } from './make-cases';

/** Cases that live in memory. What people change stays until the server stops. */
export function createDemoCaseSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Case, CaseDraft> {
  const demo = connection.market(market);

  const settle = (item: CaseRecord): Case => ({
    ...item,
    openedByName: demo.nameOf('user', item.openedById),
    assigneeName: item.assigneeId
      ? demo.nameOf('user', item.assigneeId)
      : undefined,
    conversationName: item.conversationId
      ? demo.nameOf('conversation', item.conversationId)
      : undefined,
  });
  const table = demo.tableOf(CASE_KIND, makeCases, settle);

  return demoSource<Case, CaseDraft, CaseRecord>({
    kind: CASE_KIND,
    table,
    begin: (draft, id) => {
      const number = Number(id.slice('demo:'.length));
      return {
        status: 'new',
        number: `C-${500 + number}`,
        openedAt: demo.at(0),
        updatedAt: demo.at(0),
        ...draft,
        id,
      };
    },
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),
  });
}
