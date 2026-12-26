import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { LibraryStore } from '@marketplace/documents/library/data-access';
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** Agreements with others. */
@Service()
export class ContractsStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'documents/contracts';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly moves = ['final', 'expired'] as const;
  protected override readonly hears = ['document.signed'];
  protected override readonly leavesTracesIn = [inject(LibraryStore)];
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
