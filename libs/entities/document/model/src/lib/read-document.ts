import type { Document } from './document';
import {
  DOCUMENT_ABOUT_KIND_OPTIONS,
  DOCUMENT_KIND_OPTIONS,
  DOCUMENT_STATUSES,
  DOCUMENT_VISIBILITY_OPTIONS,
} from './document-options';
import { listOf, moment, money, number, object, oneOf, text } from './readers';

const read = object<Document>(
  {
    id: text,
    status: oneOf(DOCUMENT_STATUSES),
    title: text,
    number: text,
    kind: oneOf(DOCUMENT_KIND_OPTIONS),
    version: number,
    confirmedByIds: listOf(text),
    updatedAt: moment,
  },
  {
    visibility: oneOf(DOCUMENT_VISIBILITY_OPTIONS),
    readerIds: listOf(text),
    summary: text,
    text: text,
    fileName: text,
    aboutKind: oneOf(DOCUMENT_ABOUT_KIND_OPTIONS),
    aboutId: text,
    aboutName: text,
    ownerId: text,
    ownerName: text,
    amount: money,
    startsAt: moment,
    endsAt: moment,
    keepUntil: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readDocument(value: unknown): Document | undefined {
  return read(value);
}
