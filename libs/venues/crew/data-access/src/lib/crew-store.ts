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
  ShiftLoader,
  ShiftRepository,
} from '@marketplace/entities/shift/data-access';
import { Shift, ShiftDraft } from '@marketplace/entities/shift/model';
import { TaskLoader } from '@marketplace/entities/task/data-access';
import { Task } from '@marketplace/entities/task/model';
import { EventsStore } from '@marketplace/venues/events/data-access';

/** Who works at an event. */
@Service()
export class CrewStore {
  private readonly shiftsLoader = inject(ShiftLoader);
  private readonly tasksLoader = inject(TaskLoader);
  private readonly repository = inject(ShiftRepository);
  private readonly events = inject(EventsStore);
  private readonly version = signal(0);

  /** Shifts, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Shift> | undefined> {
    const found = this.shiftsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Shift | undefined> {
    return this.shiftsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'open' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: ShiftDraft): Promise<Shift> {
    const shift = await this.repository.create(draft);
    this.refresh();
    return shift;
  }

  async change(id: string, changes: Partial<ShiftDraft>): Promise<Shift> {
    const shift = await this.repository.change(id, changes);
    this.refresh();
    return shift;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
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
