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
import { BusinessRuleLoader } from '@marketplace/entities/business-rule/data-access';
import { BusinessRule } from '@marketplace/entities/business-rule/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import {
  Listing,
  ListingDraft,
  ListingStatus,
  nextListingStatuses,
} from '@marketplace/entities/listing/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ListingStatus>[] = [
  { value: 'live', label: 'Put it online' },
  { value: 'rejected', label: 'Reject', isFinal: true },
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

/** Listings stopped before buyers saw them. */
@Service()
export class ListingScreeningStore {
  private readonly listingsLoader = inject(ListingLoader);
  private readonly businessRulesLoader = inject(BusinessRuleLoader);
  private readonly repository = inject(ListingRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Listings, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    const found = this.listingsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(listing: Listing): readonly NextStep<ListingStatus>[] {
    const next = nextListingStatuses(listing);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(listing: Listing, status: ListingStatus): Promise<Listing> {
    const moved = await this.repository.change(listing.id, { status });
    this.refresh();
    return moved;
  }

  async publish(draft: ListingDraft): Promise<Listing> {
    const listing = await this.repository.create(draft);
    this.refresh();
    return listing;
  }

  async change(id: string, changes: Partial<ListingDraft>): Promise<Listing> {
    const listing = await this.repository.change(id, changes);
    this.refresh();
    return listing;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  businessRules(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<BusinessRule> | undefined> {
    return this.businessRulesLoader.list(request);
  }

  businessRule(
    id: () => string | undefined,
  ): ResourceRef<BusinessRule | undefined> {
    return this.businessRulesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `write-a-screening-rule`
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
        kind: `trust-safety/listing-screening/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
