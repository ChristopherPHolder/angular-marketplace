import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ConversationRepository } from '@marketplace/entities/conversation/data-access';
import {
  Conversation,
  ConversationDraft,
  canConversationBecome,
  selectConversations,
} from '@marketplace/entities/conversation/model';
import { conversationMother } from './conversation.mother';

/**
 * Keeps conversations in memory and really lists, finds and changes them.
 * Tell it what there is with `setConversations()`.
 */
@Service({ autoProvided: false })
export class ConversationRepositoryFake
  implements Pick<ConversationRepository, keyof ConversationRepository>
{
  private items: readonly Conversation[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setConversations(items: readonly Conversation[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getConversations(): readonly Conversation[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Conversation>> {
    this.check();
    return selectConversations(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Conversation[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Conversation> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no conversation ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ConversationDraft): Promise<Conversation> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = conversationMother.build({ status: 'open', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<ConversationDraft>,
  ): Promise<Conversation> {
    const before = await this.get(id);
    if (changes.status && !canConversationBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideConversationRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ConversationRepositoryFake,
    {
      provide: ConversationRepository,
      useExisting: ConversationRepositoryFake,
    },
  ]);
}
