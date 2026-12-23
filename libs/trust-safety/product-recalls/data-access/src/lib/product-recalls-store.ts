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
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  RecallLoader,
  RecallRepository,
} from '@marketplace/entities/recall/data-access';
import {
  Recall,
  RecallDraft,
  RecallStatus,
  nextRecallStatuses,
} from '@marketplace/entities/recall/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<RecallStatus>[] = [
  { value: 'open', label: 'Open again' },
  { value: 'done', label: 'Mark as done' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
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

/** Dangerous products and the people who own them. */
@Service()
export class ProductRecallsStore {
  private readonly recallsLoader = inject(RecallLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(RecallRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Recalls, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Recall> | undefined> {
    const found = this.recallsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Recall | undefined> {
    return this.recallsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(recall: Recall): readonly NextStep<RecallStatus>[] {
    const next = nextRecallStatuses(recall);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(recall: Recall, status: RecallStatus): Promise<Recall> {
    const moved = await this.repository.change(recall.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: RecallDraft): Promise<Recall> {
    const recall = await this.repository.create(draft);
    this.refresh();
    return recall;
  }

  async change(id: string, changes: Partial<RecallDraft>): Promise<Recall> {
    const recall = await this.repository.change(id, changes);
    this.refresh();
    return recall;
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
   * @param what the form, such as `notify-affected-buyers`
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
        kind: `trust-safety/product-recalls/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
