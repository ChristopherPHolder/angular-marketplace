import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { LibraryStore } from '@marketplace/documents/library/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Sharing many papers with a few people, carefully. */
@Service()
export class DataRoomsStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'documents/data-rooms';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly leavesTracesIn = [inject(LibraryStore)];
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
