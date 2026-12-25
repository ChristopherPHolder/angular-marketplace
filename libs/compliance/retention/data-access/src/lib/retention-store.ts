import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { RecordsStore } from '@marketplace/compliance/records/data-access';

/** How long things are kept. */
@Service()
export class RetentionStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'compliance/retention';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly leavesTracesIn = [inject(RecordsStore)];
}
