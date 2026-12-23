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
  AssetLoader,
  AssetRepository,
} from '@marketplace/entities/asset/data-access';
import {
  Asset,
  AssetDraft,
  AssetStatus,
  nextAssetStatuses,
} from '@marketplace/entities/asset/model';
import { BookingLoader } from '@marketplace/entities/booking/data-access';
import { Booking } from '@marketplace/entities/booking/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<AssetStatus>[] = [
  { value: 'available', label: 'Make available' },
  { value: 'workshop', label: 'Send to the workshop' },
  { value: 'retired', label: 'Retire' },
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

/** Rooms people can book and use. */
@Service()
export class SpacesStore {
  private readonly assetsLoader = inject(AssetLoader);
  private readonly bookingsLoader = inject(BookingLoader);
  private readonly repository = inject(AssetRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Things to lend, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Asset> | undefined> {
    const found = this.assetsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Asset | undefined> {
    return this.assetsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'available' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(asset: Asset): readonly NextStep<AssetStatus>[] {
    const next = nextAssetStatuses(asset);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(asset: Asset, status: AssetStatus): Promise<Asset> {
    const moved = await this.repository.change(asset.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: AssetDraft): Promise<Asset> {
    const asset = await this.repository.create(draft);
    this.refresh();
    return asset;
  }

  async change(id: string, changes: Partial<AssetDraft>): Promise<Asset> {
    const asset = await this.repository.change(id, changes);
    this.refresh();
    return asset;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  bookings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Booking> | undefined> {
    return this.bookingsLoader.list(request);
  }

  booking(id: () => string | undefined): ResourceRef<Booking | undefined> {
    return this.bookingsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `book-a-room`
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
        kind: `facilities/spaces/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
