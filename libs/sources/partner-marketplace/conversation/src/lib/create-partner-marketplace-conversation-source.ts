import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { ConversationSource } from '@marketplace/entities/conversation/contract';
import {
  canConversationBecome,
  selectConversations,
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
): ConversationSource {
  const account = connection.account(market);
  return {
    cannot: ['remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectConversations(
        (await account.all('chats')).map(toConversation),
        request,
      ),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('chats', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toConversation);
    },
    create: async (draft) =>
      toConversation(await account.create('chats', fromConversation(draft))),
    async change(id, changes) {
      const theirs = await account.one('chats', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no conversation ${id}`);
      const before = toConversation(theirs);
      if (changes.status && !canConversationBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This conversation is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toConversation(
        await account.change(
          'chats',
          theirs.id,
          fromConversation({ ...before, ...changes }),
        ),
      );
    },
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} conversations in the partner marketplace from here`,
  );
}
