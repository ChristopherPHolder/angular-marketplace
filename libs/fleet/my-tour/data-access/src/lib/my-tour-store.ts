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
import {
  RouteLoader,
  RouteRepository,
} from '@marketplace/entities/route/data-access';
import { Route, RouteDraft } from '@marketplace/entities/route/model';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';
import { Shipment } from '@marketplace/entities/shipment/model';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** The round of whoever drives it. */
@Service()
export class MyTourStore {
  private readonly routesLoader = inject(RouteLoader);
  private readonly shipmentsLoader = inject(ShipmentLoader);
  private readonly repository = inject(RouteRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Rounds, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Route> | undefined> {
    const found = this.routesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Route | undefined> {
    return this.routesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'planned' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: RouteDraft): Promise<Route> {
    const route = await this.repository.create(draft);
    this.refresh();
    return route;
  }

  async change(id: string, changes: Partial<RouteDraft>): Promise<Route> {
    const route = await this.repository.change(id, changes);
    this.refresh();
    return route;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  shipments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Shipment> | undefined> {
    return this.shipmentsLoader.list(request);
  }

  shipment(id: () => string | undefined): ResourceRef<Shipment | undefined> {
    return this.shipmentsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `proof-of-delivery`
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
        kind: `fleet/my-tour/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
