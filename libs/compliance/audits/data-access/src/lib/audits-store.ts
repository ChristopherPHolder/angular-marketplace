import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RecordsStore } from '@marketplace/compliance/records/data-access';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { NextStep } from '@marketplace/core/processes/util';
import { DocumentLoader } from '@marketplace/entities/document/data-access';
import { Document } from '@marketplace/entities/document/model';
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

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<TaskStatus>[] = [
  { value: 'doing', label: 'Start on it' },
  { value: 'done', label: 'Mark as done' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
];

/** Being checked, and being ready for it. */
@Service()
export class AuditsStore {
  private readonly tasksLoader = inject(TaskLoader);
  private readonly documentsLoader = inject(DocumentLoader);
  private readonly repository = inject(TaskRepository);
  private readonly records = inject(RecordsStore);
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
    this.records.refresh();
  }

  documents(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Document> | undefined> {
    return this.documentsLoader.list(request);
  }

  document(id: () => string | undefined): ResourceRef<Document | undefined> {
    return this.documentsLoader.one(id);
  }
}
