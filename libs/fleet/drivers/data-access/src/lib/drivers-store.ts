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
import { ShiftLoader } from '@marketplace/entities/shift/data-access';
import { Shift } from '@marketplace/entities/shift/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import {
  User,
  UserDraft,
  UserStatus,
  nextUserStatuses,
} from '@marketplace/entities/user/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<UserStatus>[] = [
  { value: 'blocked', label: 'Block', isFinal: true },
  { value: 'active', label: 'Make active' },
];

/** People who drive for you. */
@Service()
export class DriversStore {
  private readonly usersLoader = inject(UserLoader);
  private readonly shiftsLoader = inject(ShiftLoader);
  private readonly repository = inject(UserRepository);
  private readonly version = signal(0);

  /** People, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    const found = this.usersLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<User | undefined> {
    return this.usersLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'active' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(user: User): readonly NextStep<UserStatus>[] {
    const next = nextUserStatuses(user);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(user: User, status: UserStatus): Promise<User> {
    const moved = await this.repository.change(user.id, { status });
    this.refresh();
    return moved;
  }

  async invite(draft: UserDraft): Promise<User> {
    const user = await this.repository.create(draft);
    this.refresh();
    return user;
  }

  async change(id: string, changes: Partial<UserDraft>): Promise<User> {
    const user = await this.repository.change(id, changes);
    this.refresh();
    return user;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  shifts(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Shift> | undefined> {
    return this.shiftsLoader.list(request);
  }

  shift(id: () => string | undefined): ResourceRef<Shift | undefined> {
    return this.shiftsLoader.one(id);
  }
}
