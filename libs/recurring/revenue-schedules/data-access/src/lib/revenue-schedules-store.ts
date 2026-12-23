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
  LedgerEntryLoader,
  LedgerEntryRepository,
} from '@marketplace/entities/ledger-entry/data-access';
import {
  LedgerEntry,
  LedgerEntryDraft,
  LedgerEntryStatus,
  nextLedgerEntryStatuses,
} from '@marketplace/entities/ledger-entry/model';
import { SubscriptionLoader } from '@marketplace/entities/subscription/data-access';
import { Subscription } from '@marketplace/entities/subscription/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<LedgerEntryStatus>[] = [
  { value: 'posted', label: 'Post it' },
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

/** When prepaid money counts as revenue. */
@Service()
export class RevenueSchedulesStore {
  private readonly ledgerEntriesLoader = inject(LedgerEntryLoader);
  private readonly subscriptionsLoader = inject(SubscriptionLoader);
  private readonly repository = inject(LedgerEntryRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Entries, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<LedgerEntry> | undefined> {
    const found = this.ledgerEntriesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<LedgerEntry | undefined> {
    return this.ledgerEntriesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(ledgerEntry: LedgerEntry): readonly NextStep<LedgerEntryStatus>[] {
    const next = nextLedgerEntryStatuses(ledgerEntry);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    ledgerEntry: LedgerEntry,
    status: LedgerEntryStatus,
  ): Promise<LedgerEntry> {
    const moved = await this.repository.change(ledgerEntry.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: LedgerEntryDraft): Promise<LedgerEntry> {
    const ledgerEntry = await this.repository.create(draft);
    this.refresh();
    return ledgerEntry;
  }

  async change(
    id: string,
    changes: Partial<LedgerEntryDraft>,
  ): Promise<LedgerEntry> {
    const ledgerEntry = await this.repository.change(id, changes);
    this.refresh();
    return ledgerEntry;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  subscriptions(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Subscription> | undefined> {
    return this.subscriptionsLoader.list(request);
  }

  subscription(
    id: () => string | undefined,
  ): ResourceRef<Subscription | undefined> {
    return this.subscriptionsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `adjust-a-schedule`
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
        kind: `recurring/revenue-schedules/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
