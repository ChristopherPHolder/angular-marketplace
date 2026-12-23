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
  PayoutLoader,
  PayoutRepository,
} from '@marketplace/entities/payout/data-access';
import {
  Payout,
  PayoutDraft,
  PayoutStatus,
  nextPayoutStatuses,
} from '@marketplace/entities/payout/model';
import { SellerLoader } from '@marketplace/entities/seller/data-access';
import { Seller } from '@marketplace/entities/seller/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<PayoutStatus>[] = [
  { value: 'held', label: 'undefined' },
  { value: 'scheduled', label: 'Schedule again' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
  { value: 'sent', label: 'Mark as sent' },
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

/** Money going out to sellers. */
@Service()
export class PayoutRunsStore {
  private readonly payoutsLoader = inject(PayoutLoader);
  private readonly sellersLoader = inject(SellerLoader);
  private readonly repository = inject(PayoutRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Payouts, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Payout> | undefined> {
    const found = this.payoutsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Payout | undefined> {
    return this.payoutsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'scheduled' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(payout: Payout): readonly NextStep<PayoutStatus>[] {
    const next = nextPayoutStatuses(payout);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(payout: Payout, status: PayoutStatus): Promise<Payout> {
    const moved = await this.repository.change(payout.id, { status });
    this.refresh();
    return moved;
  }

  async schedule(draft: PayoutDraft): Promise<Payout> {
    const payout = await this.repository.create(draft);
    this.refresh();
    return payout;
  }

  async change(id: string, changes: Partial<PayoutDraft>): Promise<Payout> {
    const payout = await this.repository.change(id, changes);
    this.refresh();
    return payout;
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  sellers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Seller> | undefined> {
    return this.sellersLoader.list(request);
  }

  seller(id: () => string | undefined): ResourceRef<Seller | undefined> {
    return this.sellersLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `schedule-a-payout-run`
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
        kind: `commissions/payout-runs/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
