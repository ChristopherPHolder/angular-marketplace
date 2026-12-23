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
  BidLoader,
  BidRepository,
} from '@marketplace/entities/bid/data-access';
import {
  Bid,
  BidDraft,
  BidStatus,
  nextBidStatuses,
} from '@marketplace/entities/bid/model';
import { LotLoader } from '@marketplace/entities/lot/data-access';
import { Lot } from '@marketplace/entities/lot/model';
import { BiddersStore } from '@marketplace/saleroom/bidders/data-access';
import { LotsStore } from '@marketplace/saleroom/lots/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<BidStatus>[] = [
  { value: 'withdrawn', label: 'Withdraw', isFinal: true },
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

/** Bids left in advance. */
@Service()
export class AbsenteeBidsStore {
  private readonly bidsLoader = inject(BidLoader);
  private readonly lotsLoader = inject(LotLoader);
  private readonly repository = inject(BidRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly lotsStore = inject(LotsStore);
  private readonly biddersStore = inject(BiddersStore);
  private readonly version = signal(0);

  /** Bids, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Bid> | undefined> {
    const found = this.bidsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Bid | undefined> {
    return this.bidsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'leading' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(bid: Bid): readonly NextStep<BidStatus>[] {
    const next = nextBidStatuses(bid);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(bid: Bid, status: BidStatus): Promise<Bid> {
    const moved = await this.repository.change(bid.id, { status });
    this.refresh();
    return moved;
  }

  async bid(draft: BidDraft): Promise<Bid> {
    const bid = await this.repository.create(draft);
    this.refresh();
    return bid;
  }

  async change(id: string, changes: Partial<BidDraft>): Promise<Bid> {
    const bid = await this.repository.change(id, changes);
    this.refresh();
    return bid;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.lotsStore.refresh();
    this.biddersStore.refresh();
  }

  lots(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Lot> | undefined> {
    return this.lotsLoader.list(request);
  }

  lot(id: () => string | undefined): ResourceRef<Lot | undefined> {
    return this.lotsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `leave-a-bid`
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
        kind: `saleroom/absentee-bids/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
