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
  AbsenceLoader,
  AbsenceRepository,
} from '@marketplace/entities/absence/data-access';
import {
  Absence,
  AbsenceDraft,
  AbsenceStatus,
  nextAbsenceStatuses,
} from '@marketplace/entities/absence/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<AbsenceStatus>[] = [
  { value: 'approved', label: 'Approve' },
  { value: 'declined', label: 'Decline', isFinal: true },
  { value: 'withdrawn', label: 'Withdraw', isFinal: true },
];

/** Days somebody is away. */
@Service()
export class AbsencesStore {
  private readonly absencesLoader = inject(AbsenceLoader);
  private readonly usersLoader = inject(UserLoader);
  private readonly repository = inject(AbsenceRepository);
  private readonly version = signal(0);

  /** Absences, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Absence> | undefined> {
    const found = this.absencesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Absence | undefined> {
    return this.absencesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'asked' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(absence: Absence): readonly NextStep<AbsenceStatus>[] {
    const next = nextAbsenceStatuses(absence);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(absence: Absence, status: AbsenceStatus): Promise<Absence> {
    const moved = await this.repository.change(absence.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: AbsenceDraft): Promise<Absence> {
    const absence = await this.repository.create(draft);
    this.refresh();
    return absence;
  }

  async change(id: string, changes: Partial<AbsenceDraft>): Promise<Absence> {
    const absence = await this.repository.change(id, changes);
    this.refresh();
    return absence;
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
