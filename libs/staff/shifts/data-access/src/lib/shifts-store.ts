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
  ShiftLoader,
  ShiftRepository,
} from '@marketplace/entities/shift/data-access';
import {
  Shift,
  ShiftDraft,
  ShiftStatus,
  nextShiftStatuses,
} from '@marketplace/entities/shift/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ShiftStatus>[] = [
  { value: 'confirmed', label: 'Confirm' },
  { value: 'offered', label: 'Offer it' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
];

/** Who works when. */
@Service()
export class ShiftsStore {
  private readonly shiftsLoader = inject(ShiftLoader);
  private readonly usersLoader = inject(UserLoader);
  private readonly repository = inject(ShiftRepository);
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

  /** What can be done with this one now. */
  steps(shift: Shift): readonly NextStep<ShiftStatus>[] {
    const next = nextShiftStatuses(shift);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(shift: Shift, status: ShiftStatus): Promise<Shift> {
    const moved = await this.repository.change(shift.id, { status });
    this.refresh();
    return moved;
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

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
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
