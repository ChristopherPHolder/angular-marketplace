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
  ClaimLoader,
  ClaimRepository,
} from '@marketplace/entities/claim/data-access';
import {
  Claim,
  ClaimDraft,
  ClaimStatus,
  nextClaimStatuses,
} from '@marketplace/entities/claim/model';
import { StockItemLoader } from '@marketplace/entities/stock-item/data-access';
import { StockItem } from '@marketplace/entities/stock-item/model';
import { StockStore } from '@marketplace/warehouse/stock/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ClaimStatus>[] = [
  { value: 'decided', label: 'Decide' },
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

/** Looking at what comes back. */
@Service()
export class ReturnedGoodsStore {
  private readonly claimsLoader = inject(ClaimLoader);
  private readonly stockItemsLoader = inject(StockItemLoader);
  private readonly repository = inject(ClaimRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly stock = inject(StockStore);
  private readonly version = signal(0);

  /** Claims, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Claim> | undefined> {
    const found = this.claimsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Claim | undefined> {
    return this.claimsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'open' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(claim: Claim): readonly NextStep<ClaimStatus>[] {
    const next = nextClaimStatuses(claim);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(claim: Claim, status: ClaimStatus): Promise<Claim> {
    const moved = await this.repository.change(claim.id, { status });
    this.refresh();
    return moved;
  }

  async open(draft: ClaimDraft): Promise<Claim> {
    const claim = await this.repository.create(draft);
    this.refresh();
    return claim;
  }

  async change(id: string, changes: Partial<ClaimDraft>): Promise<Claim> {
    const claim = await this.repository.change(id, changes);
    this.refresh();
    return claim;
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.stock.refresh();
  }

  stockItems(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<StockItem> | undefined> {
    return this.stockItemsLoader.list(request);
  }

  stockItem(id: () => string | undefined): ResourceRef<StockItem | undefined> {
    return this.stockItemsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `check-a-returned-item`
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
        kind: `warehouse/returned-goods/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
