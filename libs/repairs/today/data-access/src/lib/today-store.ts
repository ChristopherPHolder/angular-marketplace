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
  RepairLoader,
  RepairRepository,
} from '@marketplace/entities/repair/data-access';
import { Repair, RepairDraft } from '@marketplace/entities/repair/model';
import { TaskLoader } from '@marketplace/entities/task/data-access';
import { Task } from '@marketplace/entities/task/model';

/** The workshop today. */
@Service()
export class TodayStore {
  private readonly repairsLoader = inject(RepairLoader);
  private readonly tasksLoader = inject(TaskLoader);
  private readonly repository = inject(RepairRepository);
  private readonly version = signal(0);

  /** Repairs, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Repair> | undefined> {
    const found = this.repairsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Repair | undefined> {
    return this.repairsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'received' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: RepairDraft): Promise<Repair> {
    const repair = await this.repository.create(draft);
    this.refresh();
    return repair;
  }

  async change(id: string, changes: Partial<RepairDraft>): Promise<Repair> {
    const repair = await this.repository.change(id, changes);
    this.refresh();
    return repair;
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
}
