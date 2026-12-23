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
import { RoleLoader } from '@marketplace/entities/role/data-access';
import { Role } from '@marketplace/entities/role/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import {
  User,
  UserDraft,
  UserStatus,
  nextUserStatuses,
} from '@marketplace/entities/user/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<UserStatus>[] = [
  { value: 'blocked', label: 'Block', isFinal: true },
  { value: 'active', label: 'Make active' },
  { value: 'closed', label: 'Close', isFinal: true },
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

/** The accounts and their state. */
@Service()
export class HomeStore {
  private readonly usersLoader = inject(UserLoader);
  private readonly rolesLoader = inject(RoleLoader);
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

  /** What can be done with this one now. */
  steps(user: User): readonly NextStep<UserStatus>[] {
    const next = nextUserStatuses(user);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(user: User, status: UserStatus): Promise<User> {
    const moved = await this.repository.change(user.id, { status });
    this.refresh();
    return moved;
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

  roles(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Role> | undefined> {
    return this.rolesLoader.list(request);
  }

  role(id: () => string | undefined): ResourceRef<Role | undefined> {
    return this.rolesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `deactivate-in-bulk`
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
        kind: `identity/home/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
