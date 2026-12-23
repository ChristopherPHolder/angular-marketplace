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
import {
  ApiKeyLoader,
  ApiKeyRepository,
} from '@marketplace/entities/api-key/data-access';
import {
  ApiKey,
  ApiKeyDraft,
  ApiKeyStatus,
  nextApiKeyStatuses,
} from '@marketplace/entities/api-key/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ApiKeyStatus>[] = [
  { value: 'revoked', label: 'Revoke' },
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

/** Accounts for machines. */
@Service()
export class ServiceAccountsStore {
  private readonly apiKeysLoader = inject(ApiKeyLoader);
  private readonly usersLoader = inject(UserLoader);
  private readonly repository = inject(ApiKeyRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** API keys, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<ApiKey> | undefined> {
    const found = this.apiKeysLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<ApiKey | undefined> {
    return this.apiKeysLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'active' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(apiKey: ApiKey): readonly NextStep<ApiKeyStatus>[] {
    const next = nextApiKeyStatuses(apiKey);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(apiKey: ApiKey, status: ApiKeyStatus): Promise<ApiKey> {
    const moved = await this.repository.change(apiKey.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: ApiKeyDraft): Promise<ApiKey> {
    const apiKey = await this.repository.create(draft);
    this.refresh();
    return apiKey;
  }

  async change(id: string, changes: Partial<ApiKeyDraft>): Promise<ApiKey> {
    const apiKey = await this.repository.change(id, changes);
    this.refresh();
    return apiKey;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  users(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    return this.usersLoader.list(request);
  }

  user(id: () => string | undefined): ResourceRef<User | undefined> {
    return this.usersLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `rotate-a-secret`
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
        kind: `identity/service-accounts/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
