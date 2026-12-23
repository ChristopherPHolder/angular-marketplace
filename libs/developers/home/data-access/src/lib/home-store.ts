import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { ApiRequestLoader } from '@marketplace/entities/api-request/data-access';
import { ApiRequest } from '@marketplace/entities/api-request/model';
import {
  AppLoader,
  AppRepository,
} from '@marketplace/entities/app/data-access';
import { App, AppDraft } from '@marketplace/entities/app/model';
import { WebhookLoader } from '@marketplace/entities/webhook/data-access';
import { Webhook } from '@marketplace/entities/webhook/model';

/** Where people who build on the market start. */
@Service()
export class HomeStore {
  private readonly appsLoader = inject(AppLoader);
  private readonly apiRequestsLoader = inject(ApiRequestLoader);
  private readonly webhooksLoader = inject(WebhookLoader);
  private readonly repository = inject(AppRepository);
  private readonly version = signal(0);

  /** Apps, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<App> | undefined> {
    const found = this.appsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<App | undefined> {
    return this.appsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: AppDraft): Promise<App> {
    const app = await this.repository.create(draft);
    this.refresh();
    return app;
  }

  async change(id: string, changes: Partial<AppDraft>): Promise<App> {
    const app = await this.repository.change(id, changes);
    this.refresh();
    return app;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  apiRequests(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<ApiRequest> | undefined> {
    return this.apiRequestsLoader.list(request);
  }

  apiRequest(
    id: () => string | undefined,
  ): ResourceRef<ApiRequest | undefined> {
    return this.apiRequestsLoader.one(id);
  }

  webhooks(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Webhook> | undefined> {
    return this.webhooksLoader.list(request);
  }

  webhook(id: () => string | undefined): ResourceRef<Webhook | undefined> {
    return this.webhooksLoader.one(id);
  }
}
