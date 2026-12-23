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
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  RepairLoader,
  RepairRepository,
} from '@marketplace/entities/repair/data-access';
import { Repair, RepairDraft } from '@marketplace/entities/repair/model';
import { GradingStore } from '@marketplace/repairs/grading/data-access';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Selling what was repaired or taken back. */
@Service()
export class ResaleStore {
  private readonly repairsLoader = inject(RepairLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(RepairRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly grading = inject(GradingStore);
  private readonly version = signal(0);

  /** Repairs, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Repair> | undefined> {
    const found = this.repairsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Repair | undefined> {
    return this.repairsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'received' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: RepairDraft): Promise<Repair> {
    const repair = await this.repository.create(draft);
    this.refresh();
    return repair;
  }

  async change(id: string, changes: Partial<RepairDraft>): Promise<Repair> {
    const repair = await this.repository.change(id, changes);
    this.refresh();
    return repair;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.grading.refresh();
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
   * @param what the form, such as `put-it-up-for-sale`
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
        kind: `repairs/resale/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
