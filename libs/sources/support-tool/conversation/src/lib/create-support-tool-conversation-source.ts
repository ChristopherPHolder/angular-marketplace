import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { ConversationSource } from '@marketplace/entities/conversation/contract';
import {
  canConversationBecome,
  selectConversations,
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
): ConversationSource {
  const account = connection.account(market);
  return {
    cannot: ['remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectConversations(
        (await account.all('threads')).map(toConversation),
        request,
      ),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('threads', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toConversation);
    },
    create: async (draft) =>
      toConversation(await account.create('threads', fromConversation(draft))),
    async change(id, changes) {
      const theirs = await account.one('threads', toOwnId(id));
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
          'threads',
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
    `Nobody can ${what} conversations in the support tool from here`,
  );
}
