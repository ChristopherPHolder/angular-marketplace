import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** Business documents exchanged machine to machine. */
@Service()
export class EdiStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'integrations/edi';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly moves = ['review', 'final', 'archived'] as const;
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
