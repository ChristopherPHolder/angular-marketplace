import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';

/** How we work. */
@Service()
export class HandbookStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'staff/handbook';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
}
