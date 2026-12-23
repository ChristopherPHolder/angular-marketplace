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
  AppLoader,
  AppRepository,
} from '@marketplace/entities/app/data-access';
import {
  App,
  AppDraft,
  AppStatus,
  nextAppStatuses,
} from '@marketplace/entities/app/model';
import { SourceConnectionLoader } from '@marketplace/entities/source-connection/data-access';
import { SourceConnection } from '@marketplace/entities/source-connection/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<AppStatus>[] = [
  { value: 'live', label: 'Put it online' },
  { value: 'paused', label: 'Pause' },
  { value: 'rejected', label: 'Reject', isFinal: true },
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

/** Ready-made connectors to install. */
@Service()
export class ConnectorCatalogStore {
  private readonly appsLoader = inject(AppLoader);
  private readonly sourceConnectionsLoader = inject(SourceConnectionLoader);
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

  /** What can be done with this one now. */
  steps(app: App): readonly NextStep<AppStatus>[] {
    const next = nextAppStatuses(app);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(app: App, status: AppStatus): Promise<App> {
    const moved = await this.repository.change(app.id, { status });
    this.refresh();
    return moved;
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

  sourceConnections(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<SourceConnection> | undefined> {
    return this.sourceConnectionsLoader.list(request);
  }

  sourceConnection(
    id: () => string | undefined,
  ): ResourceRef<SourceConnection | undefined> {
    return this.sourceConnectionsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `request-a-connector`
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
        kind: `integrations/connector-catalog/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
