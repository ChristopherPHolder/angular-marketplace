import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { DocumentSource } from '@marketplace/entities/document/contract';
import {
  Document,
  DocumentDraft,
  canDocumentBecome,
  documentTitle,
  selectDocuments,
  documentProblem,
} from '@marketplace/entities/document/model';

import { DocumentRecord, makeDocuments } from './make-documents';

/** Documents that live in memory. What people change stays until the server stops. */
export function createDemoDocumentSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DocumentSource {
  const demo = connection.market(market);

  const settle = (item: DocumentRecord): Document => ({
    ...item,
    ownerName: item.ownerId ? demo.nameOf('user', item.ownerId) : undefined,
    visibility: item.visibility ?? 'certain',
    aboutName:
      item.aboutKind && item.aboutId
        ? demo.nameOf(item.aboutKind, item.aboutId)
        : undefined,
  });
  const table = demo.table<Document>(
    'document',
    documentTitle,
    (start, chance) => makeDocuments(start, chance).map(settle),
  );

  return demoSource<Document, DocumentDraft, DocumentRecord>({
    label: 'document',
    table,
    select: selectDocuments,
    begin: (draft, id) => {
      const number = Number(id.slice('demo:'.length));
      return {
        status: 'draft',
        number: `D-${2_000 + number}`,
        version: 1,
        confirmedByIds: [],
        updatedAt: demo.at(0),
        ...draft,
        id,
      };
    },
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),

    canBecome: canDocumentBecome,
    problem: (after, before) =>
      documentProblem(after, before, new Date(demo.at(0))),
  });
}
