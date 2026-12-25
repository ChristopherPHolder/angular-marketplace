import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { SyncRunLoader } from '@marketplace/entities/sync-run/data-access';

/** Data exchanged as files. */
@Service()
export class FilesStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'integrations/files';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly moves = ['final', 'archived'] as const;
  readonly syncRuns = moreOf(SyncRunLoader);
  readonly syncRun = oneOf(SyncRunLoader);
}
