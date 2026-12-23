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
  GoalLoader,
  GoalRepository,
} from '@marketplace/entities/goal/data-access';
import {
  Goal,
  GoalDraft,
  GoalStatus,
  nextGoalStatuses,
} from '@marketplace/entities/goal/model';
import { StockItemLoader } from '@marketplace/entities/stock-item/data-access';
import { StockItem } from '@marketplace/entities/stock-item/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<GoalStatus>[] = [
  { value: 'at-risk', label: 'Mark as at risk' },
  { value: 'reached', label: 'Mark as reached' },
  { value: 'dropped', label: 'Give it up' },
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

/** How much stock each item should have. */
@Service()
export class InventoryTargetsStore {
  private readonly goalsLoader = inject(GoalLoader);
  private readonly stockItemsLoader = inject(StockItemLoader);
  private readonly repository = inject(GoalRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Goals, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Goal> | undefined> {
    const found = this.goalsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Goal | undefined> {
    return this.goalsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'on-track' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(goal: Goal): readonly NextStep<GoalStatus>[] {
    const next = nextGoalStatuses(goal);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(goal: Goal, status: GoalStatus): Promise<Goal> {
    const moved = await this.repository.change(goal.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: GoalDraft): Promise<Goal> {
    const goal = await this.repository.create(draft);
    this.refresh();
    return goal;
  }

  async change(id: string, changes: Partial<GoalDraft>): Promise<Goal> {
    const goal = await this.repository.change(id, changes);
    this.refresh();
    return goal;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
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
   * @param what the form, such as `apply-targets-in-bulk`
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
        kind: `planning/inventory-targets/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
