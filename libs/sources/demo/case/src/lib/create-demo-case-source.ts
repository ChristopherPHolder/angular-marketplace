import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { CaseSource } from '@marketplace/entities/case/contract';
import {
  Case,
  CaseDraft,
  canCaseBecome,
  caseTitle,
  selectCases,
} from '@marketplace/entities/case/model';

import { CaseRecord, makeCases } from './make-cases';

/** Cases that live in memory. What people change stays until the server stops. */
export function createDemoCaseSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): CaseSource {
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
  const table = demo.table<Case>('case', caseTitle, (start, chance) =>
    makeCases(start, chance).map(settle),
  );

  return demoSource<Case, CaseDraft, CaseRecord>({
    label: 'case',
    table,
    select: selectCases,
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

    canBecome: canCaseBecome,
  });
}
