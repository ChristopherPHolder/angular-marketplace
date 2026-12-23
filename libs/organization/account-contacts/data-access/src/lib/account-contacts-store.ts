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
import { ConversationLoader } from '@marketplace/entities/conversation/data-access';
import { Conversation } from '@marketplace/entities/conversation/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** The people on both sides of the relationship. */
@Service()
export class AccountContactsStore {
  private readonly usersLoader = inject(UserLoader);
  private readonly conversationsLoader = inject(ConversationLoader);
  private readonly repository = inject(UserRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** People, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    const found = this.usersLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<User | undefined> {
    return this.usersLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'active' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async invite(draft: UserDraft): Promise<User> {
    const user = await this.repository.create(draft);
    this.refresh();
    return user;
  }

  async change(id: string, changes: Partial<UserDraft>): Promise<User> {
    const user = await this.repository.change(id, changes);
    this.refresh();
    return user;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  conversations(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Conversation> | undefined> {
    return this.conversationsLoader.list(request);
  }

  conversation(
    id: () => string | undefined,
  ): ResourceRef<Conversation | undefined> {
    return this.conversationsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `add-a-contact`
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
        kind: `organization/account-contacts/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
