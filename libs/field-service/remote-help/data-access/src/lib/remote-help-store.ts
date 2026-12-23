import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NextStep } from '@marketplace/core/processes/util';
import { BookingLoader } from '@marketplace/entities/booking/data-access';
import { Booking } from '@marketplace/entities/booking/model';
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
  { value: 'open', label: 'Open again' },
  { value: 'archived', label: 'Archive' },
];

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Fixing things without driving there. */
@Service()
export class RemoteHelpStore {
  private readonly conversationsLoader = inject(ConversationLoader);
  private readonly bookingsLoader = inject(BookingLoader);
  private readonly repository = inject(ConversationRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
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

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  bookings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Booking> | undefined> {
    return this.bookingsLoader.list(request);
  }

  booking(id: () => string | undefined): ResourceRef<Booking | undefined> {
    return this.bookingsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `start-a-remote-session`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `field-service/remote-help/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
