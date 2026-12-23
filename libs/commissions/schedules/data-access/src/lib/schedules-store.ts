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
import { CategoryLoader } from '@marketplace/entities/category/data-access';
import { Category } from '@marketplace/entities/category/model';
import {
  RateCardLoader,
  RateCardRepository,
} from '@marketplace/entities/rate-card/data-access';
import {
  RateCard,
  RateCardDraft,
  RateCardStatus,
  nextRateCardStatuses,
} from '@marketplace/entities/rate-card/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<RateCardStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'retired', label: 'Retire' },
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

/** Rates by category. */
@Service()
export class SchedulesStore {
  private readonly rateCardsLoader = inject(RateCardLoader);
  private readonly categoriesLoader = inject(CategoryLoader);
  private readonly repository = inject(RateCardRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Rate cards, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<RateCard> | undefined> {
    const found = this.rateCardsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<RateCard | undefined> {
    return this.rateCardsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(rateCard: RateCard): readonly NextStep<RateCardStatus>[] {
    const next = nextRateCardStatuses(rateCard);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(rateCard: RateCard, status: RateCardStatus): Promise<RateCard> {
    const moved = await this.repository.change(rateCard.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: RateCardDraft): Promise<RateCard> {
    const rateCard = await this.repository.create(draft);
    this.refresh();
    return rateCard;
  }

  async change(id: string, changes: Partial<RateCardDraft>): Promise<RateCard> {
    const rateCard = await this.repository.change(id, changes);
    this.refresh();
    return rateCard;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  categories(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Category> | undefined> {
    return this.categoriesLoader.list(request);
  }

  category(id: () => string | undefined): ResourceRef<Category | undefined> {
    return this.categoriesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `simulate-a-schedule`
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
        kind: `commissions/schedules/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
