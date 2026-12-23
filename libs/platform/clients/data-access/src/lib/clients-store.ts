import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  ClientLoader,
  ClientRepository,
} from '@marketplace/entities/client/data-access';
import {
  Client,
  ClientDraft,
  ClientStatus,
  nextClientStatuses,
} from '@marketplace/entities/client/model';
import { MarketLoader } from '@marketplace/entities/market/data-access';
import { Market } from '@marketplace/entities/market/model';
import { PackagesStore } from '@marketplace/platform/packages/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ClientStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'paused', label: 'Pause' },
  { value: 'ended', label: 'End it', isFinal: true },
];

/** Who runs markets on the platform. */
@Service()
export class ClientsStore {
  private readonly clientsLoader = inject(ClientLoader);
  private readonly marketsLoader = inject(MarketLoader);
  private readonly repository = inject(ClientRepository);
  private readonly packages = inject(PackagesStore);
  private readonly version = signal(0);

  /** Clients, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Client> | undefined> {
    const found = this.clientsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Client | undefined> {
    return this.clientsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'trial' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(client: Client): readonly NextStep<ClientStatus>[] {
    const next = nextClientStatuses(client);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(client: Client, status: ClientStatus): Promise<Client> {
    const moved = await this.repository.change(client.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: ClientDraft): Promise<Client> {
    const client = await this.repository.create(draft);
    this.refresh();
    return client;
  }

  async change(id: string, changes: Partial<ClientDraft>): Promise<Client> {
    const client = await this.repository.change(id, changes);
    this.refresh();
    return client;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.packages.refresh();
  }

  markets(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Market> | undefined> {
    return this.marketsLoader.list(request);
  }

  tradingMarket(id: () => string | undefined): ResourceRef<Market | undefined> {
    return this.marketsLoader.one(id);
  }
}
