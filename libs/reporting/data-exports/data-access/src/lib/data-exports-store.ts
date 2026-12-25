import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { ReportLoader } from '@marketplace/entities/report/data-access';

/** Data taken out as files. */
@Service()
export class DataExportsStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'reporting/data-exports';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly moves = ['final', 'archived'] as const;
  readonly reports = moreOf(ReportLoader);
  readonly report = oneOf(ReportLoader);
}
