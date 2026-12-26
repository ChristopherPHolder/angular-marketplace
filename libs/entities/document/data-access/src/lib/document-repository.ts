import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Document,
  DocumentDraft,
  DOCUMENT_KIND,
} from '@marketplace/entities/document/model';

/** The documents of the current market, from our own backend. */
@Service()
export class DocumentRepository extends KindRepository<
  Document,
  DocumentDraft
> {
  readonly kind = DOCUMENT_KIND;
}
