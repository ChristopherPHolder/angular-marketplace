import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  SourceConnectionLoader,
  SourceConnectionRepository,
} from '@marketplace/entities/source-connection/data-access';
import {
  SourceConnection,
  SourceConnectionDraft,
} from '@marketplace/entities/source-connection/model';
import { SourcesStore } from '@marketplace/studio/sources/data-access';

/** Bringing things over. */
@Service()
export class ImportsStore {
  private readonly sourceConnectionsLoader = inject(SourceConnectionLoader);
  private readonly repository = inject(SourceConnectionRepository);
  private readonly notifications = inject(Notifications);
  private readonly sources = inject(SourcesStore);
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
    if (checked.status === 'connected') {
      if (checked.status === 'connected') {
        this.notifications.push({
          topic: 'import.finished',
          text: 'The import from {what} is done',
          values: { what: checked.name },
          tone: 'success',
        });
      }
    }
    this.refresh();
    return checked;
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.sources.refresh();
  }
}
