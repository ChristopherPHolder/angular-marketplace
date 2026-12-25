import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Conversation,
  ConversationDraft,
} from '@marketplace/entities/conversation/model';
import {
  ConversationLoader,
  ConversationRepository,
} from '@marketplace/entities/conversation/data-access';
import { QueryStore } from '@marketplace/search/query/data-access';
import { FiltersStore } from '@marketplace/search/filters/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Searching in a conversation. */
@Service()
export class ChatSearchStore extends KindStore<
  Conversation,
  ConversationDraft
> {
  protected readonly domain = 'search/chat-search';
  protected readonly loader = inject(ConversationLoader);
  protected readonly repository = inject(ConversationRepository);
  protected override readonly leavesTracesIn = [
    inject(QueryStore),
    inject(FiltersStore),
  ];
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
