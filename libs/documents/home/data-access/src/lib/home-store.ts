import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';

/** Papers that matter, and what waits for you. */
@Service()
export class HomeStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'documents/home';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
}
