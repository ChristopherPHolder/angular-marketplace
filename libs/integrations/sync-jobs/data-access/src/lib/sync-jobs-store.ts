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
  SyncRunLoader,
  SyncRunRepository,
} from '@marketplace/entities/sync-run/data-access';
import {
  SyncRun,
  SyncRunDraft,
  SyncRunStatus,
  nextSyncRunStatuses,
} from '@marketplace/entities/sync-run/model';
import { TaskLoader } from '@marketplace/entities/task/data-access';
import { Task } from '@marketplace/entities/task/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<SyncRunStatus>[] = [
  { value: 'running', label: 'Start' },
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

/** Runs that carry data back and forth. */
@Service()
export class SyncJobsStore {
  private readonly syncRunsLoader = inject(SyncRunLoader);
  private readonly tasksLoader = inject(TaskLoader);
  private readonly repository = inject(SyncRunRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Sync runs, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<SyncRun> | undefined> {
    const found = this.syncRunsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<SyncRun | undefined> {
    return this.syncRunsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'running' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(syncRun: SyncRun): readonly NextStep<SyncRunStatus>[] {
    const next = nextSyncRunStatuses(syncRun);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(syncRun: SyncRun, status: SyncRunStatus): Promise<SyncRun> {
    const moved = await this.repository.change(syncRun.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: SyncRunDraft): Promise<SyncRun> {
    const syncRun = await this.repository.create(draft);
    this.refresh();
    return syncRun;
  }

  async change(id: string, changes: Partial<SyncRunDraft>): Promise<SyncRun> {
    const syncRun = await this.repository.change(id, changes);
    this.refresh();
    return syncRun;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  tasks(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Task> | undefined> {
    return this.tasksLoader.list(request);
  }

  task(id: () => string | undefined): ResourceRef<Task | undefined> {
    return this.tasksLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `schedule-a-sync`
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
        kind: `integrations/sync-jobs/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
