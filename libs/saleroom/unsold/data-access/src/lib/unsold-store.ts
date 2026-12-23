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
  LotLoader,
  LotRepository,
} from '@marketplace/entities/lot/data-access';
import {
  Lot,
  LotDraft,
  LotStatus,
  nextLotStatuses,
} from '@marketplace/entities/lot/model';
import { OfferLoader } from '@marketplace/entities/offer/data-access';
import { Offer } from '@marketplace/entities/offer/model';
import { LotsStore } from '@marketplace/saleroom/lots/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<LotStatus>[] = [
  { value: 'open', label: 'Open again' },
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

/** What did not sell. */
@Service()
export class UnsoldStore {
  private readonly lotsLoader = inject(LotLoader);
  private readonly offersLoader = inject(OfferLoader);
  private readonly repository = inject(LotRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly lotsStore = inject(LotsStore);
  private readonly version = signal(0);

  /** Lots, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Lot> | undefined> {
    const found = this.lotsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Lot | undefined> {
    return this.lotsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(lot: Lot): readonly NextStep<LotStatus>[] {
    const next = nextLotStatuses(lot);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(lot: Lot, status: LotStatus): Promise<Lot> {
    const moved = await this.repository.change(lot.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: LotDraft): Promise<Lot> {
    const lot = await this.repository.create(draft);
    this.refresh();
    return lot;
  }

  async change(id: string, changes: Partial<LotDraft>): Promise<Lot> {
    const lot = await this.repository.change(id, changes);
    this.refresh();
    return lot;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.lotsStore.refresh();
  }

  offers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Offer> | undefined> {
    return this.offersLoader.list(request);
  }

  offer(id: () => string | undefined): ResourceRef<Offer | undefined> {
    return this.offersLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `offer-after-the-sale`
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
        kind: `saleroom/unsold/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
