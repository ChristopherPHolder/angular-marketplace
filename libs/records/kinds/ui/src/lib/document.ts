import {
  DocumentCard,
  DocumentHighlight,
  DocumentInspector,
  DocumentLabel,
  DocumentRow,
  DocumentTile,
  DocumentWays,
} from '@marketplace/entities/document/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws documents. */
export const documentViews: RecordViews = {
  input: 'document',
  inputs: 'documents',
  ways: DocumentWays,
  row: DocumentRow,
  card: DocumentCard,
  label: DocumentLabel,
  inspector: DocumentInspector,
  looks: [DocumentLabel, DocumentHighlight, DocumentCard, DocumentTile],
};
