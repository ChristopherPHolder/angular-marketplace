import { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Document,
  DOCUMENT_KIND,
  DocumentDraft,
  documentProblem,
} from '@marketplace/entities/document/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { DocumentRecord, makeDocuments } from './make-documents';

/** Documents that live in memory. What people change stays until the server stops. */
export function createDemoDocumentSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Document, DocumentDraft> {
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
  const table = demo.tableOf(DOCUMENT_KIND, makeDocuments, settle);

  return demoSource<Document, DocumentDraft, DocumentRecord>({
    kind: DOCUMENT_KIND,
    table,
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

    problem: (after, before) =>
      documentProblem(after, before, new Date(demo.at(0))),
  });
}
