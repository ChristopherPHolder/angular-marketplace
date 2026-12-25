import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Conversation,
  CONVERSATION_KIND,
  ConversationDraft,
} from '@marketplace/entities/conversation/model';
import {
  PartnerMarketplaceConnection,
  toOwnId,
} from '@marketplace/sources/partner-marketplace/connection';
import { fromConversation, toConversation } from './to-conversation';

/** Conversations from the partner marketplace. */
export function createPartnerMarketplaceConversationSource(
  market: MarketConfiguration,
  connection: PartnerMarketplaceConnection,
): DataSource<Conversation, ConversationDraft> {
  return providerSource({
    kind: CONVERSATION_KIND,
    account: connection.account(market),
    resource: 'chats',
    toOwnId,
    toOurs: toConversation,
    toTheirs: fromConversation,
    cannot: ['remove'],
  });
}
