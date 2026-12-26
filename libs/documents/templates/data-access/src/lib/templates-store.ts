import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { ClausesStore } from '@marketplace/documents/clauses/data-access';

/** Papers to fill in. */
@Service()
export class TemplatesStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'documents/templates';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly moves = ['final', 'archived'] as const;
  protected override readonly leavesTracesIn = [inject(ClausesStore)];
}
