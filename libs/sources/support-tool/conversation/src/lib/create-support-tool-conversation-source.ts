import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Conversation,
  CONVERSATION_KIND,
  ConversationDraft,
} from '@marketplace/entities/conversation/model';
import {
  SupportToolConnection,
  toOwnId,
} from '@marketplace/sources/support-tool/connection';
import { fromConversation, toConversation } from './to-conversation';

/** Conversations from the support tool. */
export function createSupportToolConversationSource(
  market: MarketConfiguration,
  connection: SupportToolConnection,
): DataSource<Conversation, ConversationDraft> {
  return providerSource({
    kind: CONVERSATION_KIND,
    account: connection.account(market),
    resource: 'threads',
    toOwnId,
    toOurs: toConversation,
    toTheirs: fromConversation,
    cannot: ['remove'],
  });
}
