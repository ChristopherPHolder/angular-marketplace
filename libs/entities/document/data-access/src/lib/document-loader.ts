import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Document } from '@marketplace/entities/document/model';
import { DocumentRepository } from './document-repository';

/** Loads documents for a page, and follows what is asked for. */
@Service()
export class DocumentLoader extends KindLoader<Document> {
  protected readonly repository = inject(DocumentRepository);
}
