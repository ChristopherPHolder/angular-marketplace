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
import {
  AppLoader,
  AppRepository,
} from '@marketplace/entities/app/data-access';
import { App, AppDraft } from '@marketplace/entities/app/model';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Showing what you sell on your own website. */
@Service()
export class WidgetsForWebsitesStore {
  private readonly appsLoader = inject(AppLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(AppRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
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

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(request);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `website-widget-builder`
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
        kind: `developers/widgets-for-websites/${what}`,
        about,
        answers,
      },
    );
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
    return `markets/${market}/settings/developers/widgets-for-websites/${page}`;
  }
}
