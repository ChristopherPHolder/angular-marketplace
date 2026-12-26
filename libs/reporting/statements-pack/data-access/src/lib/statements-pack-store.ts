import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { ReportLoader } from '@marketplace/entities/report/data-access';

/** Papers for the board. */
@Service()
export class StatementsPackStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'reporting/statements-pack';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly moves = ['review', 'final', 'archived'] as const;
  readonly reports = moreOf(ReportLoader);
  readonly report = oneOf(ReportLoader);
}
