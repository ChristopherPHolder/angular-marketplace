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
import { ApiKeyLoader } from '@marketplace/entities/api-key/data-access';
import { ApiKey } from '@marketplace/entities/api-key/model';
import {
  ApiRequestLoader,
  ApiRequestRepository,
} from '@marketplace/entities/api-request/data-access';
import {
  ApiRequest,
  ApiRequestDraft,
} from '@marketplace/entities/api-request/model';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Who calls our interface, and how much. */
@Service()
export class ApiUsageStore {
  private readonly apiRequestsLoader = inject(ApiRequestLoader);
  private readonly apiKeysLoader = inject(ApiKeyLoader);
  private readonly repository = inject(ApiRequestRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Requests, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<ApiRequest> | undefined> {
    const found = this.apiRequestsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<ApiRequest | undefined> {
    return this.apiRequestsLoader.one(id);
  }

  /** How many there are, such as `count({ id: …  })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: ApiRequestDraft): Promise<ApiRequest> {
    const apiRequest = await this.repository.create(draft);
    this.refresh();
    return apiRequest;
  }

  async change(
    id: string,
    changes: Partial<ApiRequestDraft>,
  ): Promise<ApiRequest> {
    const apiRequest = await this.repository.change(id, changes);
    this.refresh();
    return apiRequest;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  apiKeys(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<ApiKey> | undefined> {
    return this.apiKeysLoader.list(request);
  }

  apiKey(id: () => string | undefined): ResourceRef<ApiKey | undefined> {
    return this.apiKeysLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `set-a-quota-for-a-consumer`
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
        kind: `integrations/api-usage/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
