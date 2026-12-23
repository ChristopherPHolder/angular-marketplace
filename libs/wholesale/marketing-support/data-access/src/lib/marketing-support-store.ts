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
  BudgetLoader,
  BudgetRepository,
} from '@marketplace/entities/budget/data-access';
import {
  Budget,
  BudgetDraft,
  BudgetStatus,
  nextBudgetStatuses,
} from '@marketplace/entities/budget/model';
import { MediaAssetLoader } from '@marketplace/entities/media-asset/data-access';
import { MediaAsset } from '@marketplace/entities/media-asset/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<BudgetStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'closed', label: 'Close', isFinal: true },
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

/** Money and material for dealers who advertise with us. */
@Service()
export class MarketingSupportStore {
  private readonly budgetsLoader = inject(BudgetLoader);
  private readonly mediaAssetsLoader = inject(MediaAssetLoader);
  private readonly repository = inject(BudgetRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Budgets, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Budget> | undefined> {
    const found = this.budgetsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Budget | undefined> {
    return this.budgetsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'planned' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(budget: Budget): readonly NextStep<BudgetStatus>[] {
    const next = nextBudgetStatuses(budget);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(budget: Budget, status: BudgetStatus): Promise<Budget> {
    const moved = await this.repository.change(budget.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: BudgetDraft): Promise<Budget> {
    const budget = await this.repository.create(draft);
    this.refresh();
    return budget;
  }

  async change(id: string, changes: Partial<BudgetDraft>): Promise<Budget> {
    const budget = await this.repository.change(id, changes);
    this.refresh();
    return budget;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  mediaAssets(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<MediaAsset> | undefined> {
    return this.mediaAssetsLoader.list(request);
  }

  mediaAsset(
    id: () => string | undefined,
  ): ResourceRef<MediaAsset | undefined> {
    return this.mediaAssetsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `claim-marketing-funds`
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
        kind: `wholesale/marketing-support/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
