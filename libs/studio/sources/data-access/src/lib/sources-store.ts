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
import { NextStep } from '@marketplace/core/processes/util';
import {
  SourceConnectionLoader,
  SourceConnectionRepository,
} from '@marketplace/entities/source-connection/data-access';
import {
  SourceConnection,
  SourceConnectionDraft,
  SourceConnectionStatus,
  nextSourceConnectionStatuses,
} from '@marketplace/entities/source-connection/model';
import { MarketsStore } from '@marketplace/studio/markets/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<SourceConnectionStatus>[] = [
  { value: 'connected', label: 'Connect' },
  { value: 'off', label: 'Switch off' },
];

/** Where a market gets its things from. */
@Service()
export class SourcesStore {
  private readonly sourceConnectionsLoader = inject(SourceConnectionLoader);
  private readonly repository = inject(SourceConnectionRepository);
  private readonly notifications = inject(Notifications);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly marketsStore = inject(MarketsStore);
  private readonly version = signal(0);

  /** Connected sources, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<SourceConnection> | undefined> {
    const found = this.sourceConnectionsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<SourceConnection | undefined> {
    return this.sourceConnectionsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'setup' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(
    sourceConnection: SourceConnection,
  ): readonly NextStep<SourceConnectionStatus>[] {
    const next = nextSourceConnectionStatuses(sourceConnection);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    sourceConnection: SourceConnection,
    status: SourceConnectionStatus,
  ): Promise<SourceConnection> {
    const moved = await this.repository.change(sourceConnection.id, { status });
    this.refresh();
    return moved;
  }

  async connect(draft: SourceConnectionDraft): Promise<SourceConnection> {
    const sourceConnection = await this.repository.create(draft);
    this.refresh();
    return sourceConnection;
  }

  async change(
    id: string,
    changes: Partial<SourceConnectionDraft>,
  ): Promise<SourceConnection> {
    const sourceConnection = await this.repository.change(id, changes);
    this.refresh();
    return sourceConnection;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Asks again how it is doing. */
  async check(connection: SourceConnection): Promise<SourceConnection> {
    const checked = await this.repository.get(connection.id);
    if (checked.status === 'failing') {
      if (checked.status === 'failing') {
        this.notifications.push({
          topic: 'source.failed',
          text: '{what} stopped answering',
          values: { what: checked.name },
          tone: 'danger',
        });
      }
    }
    this.refresh();
    return checked;
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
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
    return `markets/${market}/settings/studio/sources/${page}`;
  }
}
