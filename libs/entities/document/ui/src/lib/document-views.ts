import { KindViews } from '@marketplace/core/kinds/util';
import { Document, DOCUMENT_KIND } from '@marketplace/entities/document/model';
import { DocumentHighlight } from './document-highlight/document-highlight';

/** What only documents have, for the views and pages that all kinds share. */
export const DOCUMENT_VIEWS: KindViews<Document> = {
  kind: DOCUMENT_KIND,
  highlight: DocumentHighlight,
};
