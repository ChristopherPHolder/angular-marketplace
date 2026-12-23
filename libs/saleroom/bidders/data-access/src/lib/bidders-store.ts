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
import { AuctionSaleLoader } from '@marketplace/entities/auction-sale/data-access';
import { AuctionSale } from '@marketplace/entities/auction-sale/model';
import {
  BidderLoader,
  BidderRepository,
} from '@marketplace/entities/bidder/data-access';
import {
  Bidder,
  BidderDraft,
  BidderStatus,
  nextBidderStatuses,
} from '@marketplace/entities/bidder/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<BidderStatus>[] = [
  { value: 'approved', label: 'Approve' },
  { value: 'refused', label: 'Refuse' },
  { value: 'blocked', label: 'Block', isFinal: true },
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

/** Who may bid. */
@Service()
export class BiddersStore {
  private readonly biddersLoader = inject(BidderLoader);
  private readonly auctionSalesLoader = inject(AuctionSaleLoader);
  private readonly repository = inject(BidderRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Bidders, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Bidder> | undefined> {
    const found = this.biddersLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Bidder | undefined> {
    return this.biddersLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'registered' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(bidder: Bidder): readonly NextStep<BidderStatus>[] {
    const next = nextBidderStatuses(bidder);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(bidder: Bidder, status: BidderStatus): Promise<Bidder> {
    const moved = await this.repository.change(bidder.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: BidderDraft): Promise<Bidder> {
    const bidder = await this.repository.create(draft);
    this.refresh();
    return bidder;
  }

  async change(id: string, changes: Partial<BidderDraft>): Promise<Bidder> {
    const bidder = await this.repository.change(id, changes);
    this.refresh();
    return bidder;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  auctionSales(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<AuctionSale> | undefined> {
    return this.auctionSalesLoader.list(request);
  }

  auctionSale(
    id: () => string | undefined,
  ): ResourceRef<AuctionSale | undefined> {
    return this.auctionSalesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `register-to-bid`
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
        kind: `saleroom/bidders/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
