import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';
import { TasksStore } from '@marketplace/staff/tasks/data-access';

/** Starting well in a new job. */
@Service()
export class FirstDaysStore {
  private readonly tasksLoader = inject(TaskLoader);
  private readonly usersLoader = inject(UserLoader);
  private readonly repository = inject(TaskRepository);
  private readonly tasksStore = inject(TasksStore);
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
    this.tasksStore.refresh();
  }

  users(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    return this.usersLoader.list(request);
  }

  user(id: () => string | undefined): ResourceRef<User | undefined> {
    return this.usersLoader.one(id);
  }
}
