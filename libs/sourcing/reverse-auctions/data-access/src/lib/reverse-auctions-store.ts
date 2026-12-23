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
  AuctionSaleLoader,
  AuctionSaleRepository,
} from '@marketplace/entities/auction-sale/data-access';
import {
  AuctionSale,
  AuctionSaleDraft,
  AuctionSaleStatus,
  nextAuctionSaleStatuses,
} from '@marketplace/entities/auction-sale/model';
import { BidLoader } from '@marketplace/entities/bid/data-access';
import { Bid } from '@marketplace/entities/bid/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<AuctionSaleStatus>[] = [
  { value: 'open', label: 'Open again' },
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

/** Auctions in which suppliers bid the price down. */
@Service()
export class ReverseAuctionsStore {
  private readonly auctionSalesLoader = inject(AuctionSaleLoader);
  private readonly bidsLoader = inject(BidLoader);
  private readonly repository = inject(AuctionSaleRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Auctions, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<AuctionSale> | undefined> {
    const found = this.auctionSalesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<AuctionSale | undefined> {
    return this.auctionSalesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'planned' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(auctionSale: AuctionSale): readonly NextStep<AuctionSaleStatus>[] {
    const next = nextAuctionSaleStatuses(auctionSale);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    auctionSale: AuctionSale,
    status: AuctionSaleStatus,
  ): Promise<AuctionSale> {
    const moved = await this.repository.change(auctionSale.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: AuctionSaleDraft): Promise<AuctionSale> {
    const auctionSale = await this.repository.create(draft);
    this.refresh();
    return auctionSale;
  }

  async change(
    id: string,
    changes: Partial<AuctionSaleDraft>,
  ): Promise<AuctionSale> {
    const auctionSale = await this.repository.change(id, changes);
    this.refresh();
    return auctionSale;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  bids(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Bid> | undefined> {
    return this.bidsLoader.list(request);
  }

  bid(id: () => string | undefined): ResourceRef<Bid | undefined> {
    return this.bidsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `set-up-a-reverse-auction`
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
        kind: `sourcing/reverse-auctions/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
