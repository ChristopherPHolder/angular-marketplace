import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { QuoteLoader } from '@marketplace/entities/quote/data-access';

/** Reusable shapes for quote documents. */
@Service()
export class TemplatesStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'quoting/templates';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly moves = ['final', 'archived'] as const;
  readonly quotes = moreOf(QuoteLoader);
  readonly quote = oneOf(QuoteLoader);
}
