import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { LibraryStore } from '@marketplace/documents/library/data-access';

/** Turning paper into files. */
@Service()
export class ScanningStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'documents/scanning';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly leavesTracesIn = [inject(LibraryStore)];
}
