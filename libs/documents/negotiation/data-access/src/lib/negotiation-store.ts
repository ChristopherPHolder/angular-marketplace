import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { ContractsStore } from '@marketplace/documents/contracts/data-access';
import { ConversationLoader } from '@marketplace/entities/conversation/data-access';

/** Agreeing on the wording together. */
@Service()
export class NegotiationStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'documents/negotiation';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly leavesTracesIn = [inject(ContractsStore)];
  readonly conversations = moreOf(ConversationLoader);
  readonly conversation = oneOf(ConversationLoader);
}
