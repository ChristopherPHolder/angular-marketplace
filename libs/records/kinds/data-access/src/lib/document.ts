import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import {
  DOCUMENT_ABOUT_KIND_OPTIONS,
  DOCUMENT_KIND_OPTIONS,
  DOCUMENT_STATUSES,
  DOCUMENT_VISIBILITY_OPTIONS,
  Document,
  documentTitle,
} from '@marketplace/entities/document/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load documents, and what is worth knowing about each. */
export const documentData = recordData<Document>({
  loader: DocumentLoader,
  repository: DocumentRepository,
  label: 'Document',
  failed: 'We couldn’t load the documents',
  titleOf: documentTitle,
  sort: '-updatedAt',
  statuses: DOCUMENT_STATUSES,
  choices: {
    status: DOCUMENT_STATUSES,
    kind: DOCUMENT_KIND_OPTIONS,
    visibility: DOCUMENT_VISIBILITY_OPTIONS,
    aboutKind: DOCUMENT_ABOUT_KIND_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'amount', label: 'Amount', kind: 'money' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
  ],
});
