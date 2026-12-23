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
import { PlanLoader } from '@marketplace/entities/plan/data-access';
import { Plan } from '@marketplace/entities/plan/model';
import {
  PriceListLoader,
  PriceListRepository,
} from '@marketplace/entities/price-list/data-access';
import {
  PriceList,
  PriceListDraft,
  PriceListStatus,
  nextPriceListStatuses,
} from '@marketplace/entities/price-list/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<PriceListStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'expired', label: 'Mark as expired' },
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

/** Lowering prices so old stock sells. */
@Service()
export class MarkdownsStore {
  private readonly priceListsLoader = inject(PriceListLoader);
  private readonly plansLoader = inject(PlanLoader);
  private readonly repository = inject(PriceListRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Price lists, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<PriceList> | undefined> {
    const found = this.priceListsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<PriceList | undefined> {
    return this.priceListsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(priceList: PriceList): readonly NextStep<PriceListStatus>[] {
    const next = nextPriceListStatuses(priceList);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    priceList: PriceList,
    status: PriceListStatus,
  ): Promise<PriceList> {
    const moved = await this.repository.change(priceList.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: PriceListDraft): Promise<PriceList> {
    const priceList = await this.repository.create(draft);
    this.refresh();
    return priceList;
  }

  async change(
    id: string,
    changes: Partial<PriceListDraft>,
  ): Promise<PriceList> {
    const priceList = await this.repository.change(id, changes);
    this.refresh();
    return priceList;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  plans(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Plan> | undefined> {
    return this.plansLoader.list(request);
  }

  chosenPlan(id: () => string | undefined): ResourceRef<Plan | undefined> {
    return this.plansLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `approve-a-markdown`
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
        kind: `planning/markdowns/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
