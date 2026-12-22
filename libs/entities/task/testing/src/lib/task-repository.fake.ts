import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { TaskRepository } from '@marketplace/entities/task/data-access';
import {
  Task,
  TaskDraft,
  canTaskBecome,
  selectTasks,
} from '@marketplace/entities/task/model';
import { taskMother } from './task.mother';

/**
 * Keeps tasks in memory and really lists, finds and changes them.
 * Tell it what there is with `setTasks()`.
 */
@Service({ autoProvided: false })
export class TaskRepositoryFake
  implements Pick<TaskRepository, keyof TaskRepository>
{
  private items: readonly Task[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setTasks(items: readonly Task[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getTasks(): readonly Task[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Task>> {
    this.check();
    return selectTasks(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Task[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Task> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no task ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: TaskDraft): Promise<Task> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = taskMother.build({ status: 'open', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<TaskDraft>): Promise<Task> {
    const before = await this.get(id);
    if (changes.status && !canTaskBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideTaskRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    TaskRepositoryFake,
    { provide: TaskRepository, useExisting: TaskRepositoryFake },
  ]);
}
