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
  DeliveryAreaLoader,
  DeliveryAreaRepository,
} from '@marketplace/entities/delivery-area/data-access';
import {
  DeliveryArea,
  DeliveryAreaDraft,
  DeliveryAreaStatus,
  nextDeliveryAreaStatuses,
} from '@marketplace/entities/delivery-area/model';
import { RateCardLoader } from '@marketplace/entities/rate-card/data-access';
import { RateCard } from '@marketplace/entities/rate-card/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<DeliveryAreaStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'paused', label: 'Pause' },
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

/** Areas with their own prices and days. */
@Service()
export class ZonesStore {
  private readonly deliveryAreasLoader = inject(DeliveryAreaLoader);
  private readonly rateCardsLoader = inject(RateCardLoader);
  private readonly repository = inject(DeliveryAreaRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Delivery areas, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<DeliveryArea> | undefined> {
    const found = this.deliveryAreasLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<DeliveryArea | undefined> {
    return this.deliveryAreasLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'active' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(deliveryArea: DeliveryArea): readonly NextStep<DeliveryAreaStatus>[] {
    const next = nextDeliveryAreaStatuses(deliveryArea);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    deliveryArea: DeliveryArea,
    status: DeliveryAreaStatus,
  ): Promise<DeliveryArea> {
    const moved = await this.repository.change(deliveryArea.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: DeliveryAreaDraft): Promise<DeliveryArea> {
    const deliveryArea = await this.repository.create(draft);
    this.refresh();
    return deliveryArea;
  }

  async change(
    id: string,
    changes: Partial<DeliveryAreaDraft>,
  ): Promise<DeliveryArea> {
    const deliveryArea = await this.repository.change(id, changes);
    this.refresh();
    return deliveryArea;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  rateCards(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<RateCard> | undefined> {
    return this.rateCardsLoader.list(request);
  }

  rateCard(id: () => string | undefined): ResourceRef<RateCard | undefined> {
    return this.rateCardsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `exclude-an-address`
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
        kind: `shipping-desk/zones/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
