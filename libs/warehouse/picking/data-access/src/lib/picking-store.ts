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
import { Notifications } from '@marketplace/core/notifications/util';
import { NextStep } from '@marketplace/core/processes/util';
import { OrderLoader } from '@marketplace/entities/order/data-access';
import { Order } from '@marketplace/entities/order/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import {
  Task,
  TaskDraft,
  TaskStatus,
  nextTaskStatuses,
} from '@marketplace/entities/task/model';
import { StockStore } from '@marketplace/warehouse/stock/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<TaskStatus>[] = [
  { value: 'doing', label: 'Start on it' },
  { value: 'done', label: 'Mark as done' },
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

/** Fetching what was ordered. */
@Service()
export class PickingStore {
  private readonly tasksLoader = inject(TaskLoader);
  private readonly ordersLoader = inject(OrderLoader);
  private readonly repository = inject(TaskRepository);
  private readonly notifications = inject(Notifications);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly stock = inject(StockStore);
  private readonly version = signal(0);

  /** Tasks, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Task> | undefined> {
    const found = this.tasksLoader.list(request);
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('order.placed')();
    });
  }

  one(id: () => string | undefined): ResourceRef<Task | undefined> {
    return this.tasksLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'open' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(task: Task): readonly NextStep<TaskStatus>[] {
    const next = nextTaskStatuses(task);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(task: Task, status: TaskStatus): Promise<Task> {
    const moved = await this.repository.change(task.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: TaskDraft): Promise<Task> {
    const task = await this.repository.create(draft);
    this.refresh();
    return task;
  }

  async change(id: string, changes: Partial<TaskDraft>): Promise<Task> {
    const task = await this.repository.change(id, changes);
    this.refresh();
    return task;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.stock.refresh();
  }

  orders(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Order> | undefined> {
    return this.ordersLoader.list(request);
  }

  order(id: () => string | undefined): ResourceRef<Order | undefined> {
    return this.ordersLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `pick-a-list`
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
        kind: `warehouse/picking/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
