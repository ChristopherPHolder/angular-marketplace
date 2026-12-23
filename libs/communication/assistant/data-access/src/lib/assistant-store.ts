import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CasesStore } from '@marketplace/communication/cases/data-access';
import { HelpStore } from '@marketplace/communication/help/data-access';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  ConversationLoader,
  ConversationRepository,
} from '@marketplace/entities/conversation/data-access';
import {
  Conversation,
  ConversationDraft,
  ConversationStatus,
  nextConversationStatuses,
} from '@marketplace/entities/conversation/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ConversationStatus>[] = [
  { value: 'archived', label: 'Archive' },
];

/** Quick answers by a machine. */
@Service()
export class AssistantStore {
  private readonly conversationsLoader = inject(ConversationLoader);
  private readonly repository = inject(ConversationRepository);
  private readonly help = inject(HelpStore);
  private readonly casesStore = inject(CasesStore);
  private readonly version = signal(0);

  /** Conversations, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Conversation> | undefined> {
    const found = this.conversationsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Conversation | undefined> {
    return this.conversationsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'open' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(conversation: Conversation): readonly NextStep<ConversationStatus>[] {
    const next = nextConversationStatuses(conversation);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    conversation: Conversation,
    status: ConversationStatus,
  ): Promise<Conversation> {
    const moved = await this.repository.change(conversation.id, { status });
    this.refresh();
    return moved;
  }

  async start(draft: ConversationDraft): Promise<Conversation> {
    const conversation = await this.repository.create(draft);
    this.refresh();
    return conversation;
  }

  async change(
    id: string,
    changes: Partial<ConversationDraft>,
  ): Promise<Conversation> {
    const conversation = await this.repository.change(id, changes);
    this.refresh();
    return conversation;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.help.refresh();
    this.casesStore.refresh();
  }
}
