import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';

/** Wordings that were checked once and can be used again. */
@Service()
export class ClausesStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'documents/clauses';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly moves = ['final', 'archived'] as const;
}
