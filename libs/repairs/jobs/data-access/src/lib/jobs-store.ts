import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  RepairLoader,
  RepairRepository,
} from '@marketplace/entities/repair/data-access';
import {
  Repair,
  RepairDraft,
  RepairStatus,
  nextRepairStatuses,
} from '@marketplace/entities/repair/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<RepairStatus>[] = [
  { value: 'diagnosed', label: 'Mark as diagnosed' },
  { value: 'working', label: 'Start work' },
  { value: 'ready', label: 'Ready for pickup' },
  { value: 'returned', label: 'Send it back' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
];

/** Repairs from start to end. */
@Service()
export class JobsStore {
  private readonly repairsLoader = inject(RepairLoader);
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

  /** What can be done with this one now. */
  steps(repair: Repair): readonly NextStep<RepairStatus>[] {
    const next = nextRepairStatuses(repair);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(repair: Repair, status: RepairStatus): Promise<Repair> {
    const moved = await this.repository.change(repair.id, { status });
    this.refresh();
    return moved;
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
}
