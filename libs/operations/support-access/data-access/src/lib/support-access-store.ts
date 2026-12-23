import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { CaseLoader } from '@marketplace/entities/case/data-access';
import { Case } from '@marketplace/entities/case/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import { PeopleStore } from '@marketplace/operations/people/data-access';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Seeing what a person sees. */
@Service()
export class SupportAccessStore {
  private readonly usersLoader = inject(UserLoader);
  private readonly casesLoader = inject(CaseLoader);
  private readonly repository = inject(UserRepository);
  private readonly notifications = inject(Notifications);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly people = inject(PeopleStore);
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

  /** Goes into the log with the reason, so everybody can check it later. */
  async openAccount(user: User, reason: string): Promise<void> {
    await this.send('open-an-account', { reason }, user.id);
    this.notifications.push({
      topic: 'support-access.started',
      text: 'Support opened the account of {what}',
      values: { what: user.name },
    });
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.people.refresh();
  }

  cases(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Case> | undefined> {
    return this.casesLoader.list(request);
  }

  supportCase(id: () => string | undefined): ResourceRef<Case | undefined> {
    return this.casesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `request-access-to-an-account`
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
        kind: `operations/support-access/${what}`,
        about,
        answers,
      },
    );
    this.notifications.push({
      topic: 'support-access.requested',
      text: 'Our support would like to look into your account',
    });
    this.refresh();
    return sent;
  }

  /** What was kept for a page. An empty object when nobody changed anything. */
  settings(
    page: string,
  ): ResourceRef<Readonly<Record<string, unknown>> | undefined> {
    const path = this.settingsPath(page);
    return resource({
      id: path,
      loader: () => this.api.get<Readonly<Record<string, unknown>>>(path),
    });
  }

  async keep(
    page: string,
    values: Readonly<Record<string, unknown>>,
  ): Promise<void> {
    await this.api.put(this.settingsPath(page), values);
  }

  private settingsPath(page: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/settings/operations/support-access/${page}`;
  }
}
