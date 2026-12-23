import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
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
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import {
  Task,
  TaskDraft,
  TaskStatus,
  nextTaskStatuses,
} from '@marketplace/entities/task/model';
import { VehicleLoader } from '@marketplace/entities/vehicle/data-access';
import { Vehicle } from '@marketplace/entities/vehicle/model';
import { VehiclesStore } from '@marketplace/fleet/vehicles/data-access';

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

/** Keeping vehicles safe. */
@Service()
export class MaintenanceStore {
  private readonly tasksLoader = inject(TaskLoader);
  private readonly vehiclesLoader = inject(VehicleLoader);
  private readonly repository = inject(TaskRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly vehiclesStore = inject(VehiclesStore);
  private readonly version = signal(0);

  /** Tasks, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Task> | undefined> {
    const found = this.tasksLoader.list(request);
    return reloadOn(found, this.version);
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
    this.vehiclesStore.refresh();
  }

  vehicles(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Vehicle> | undefined> {
    return this.vehiclesLoader.list(request);
  }

  vehicle(id: () => string | undefined): ResourceRef<Vehicle | undefined> {
    return this.vehiclesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `report-a-defect`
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
        kind: `fleet/maintenance/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }

  /** What was kept for a page. An empty object when nobody changed anything. */
  settings(
    page: string,
  ): ResourceRef<Readonly<Record<string, unknown>> | undefined> {
    const path = this.settingsPath(page);
    return resource({
      id: path,
      loader: () => this.api.get<Readonly<Record<string, unknown>>>(path),
    });
  }

  async keep(
    page: string,
    values: Readonly<Record<string, unknown>>,
  ): Promise<void> {
    await this.api.put(this.settingsPath(page), values);
  }

  private settingsPath(page: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/settings/fleet/maintenance/${page}`;
  }
}
