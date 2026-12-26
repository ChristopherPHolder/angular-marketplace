import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { TimelinesStore } from '@marketplace/customers/timelines/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Letters to customers. */
@Service()
export class LettersStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'customers/letters';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly moves = ['review', 'final', 'archived'] as const;
  protected override readonly leavesTracesIn = [inject(TimelinesStore)];
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
