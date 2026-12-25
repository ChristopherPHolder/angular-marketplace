import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** Promises a bank makes on our behalf. */
@Service()
export class GuaranteesStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'treasury/guarantees';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly moves = ['final', 'expired', 'archived'] as const;
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
