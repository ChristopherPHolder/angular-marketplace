import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { ShiftLoader } from '@marketplace/entities/shift/data-access';
import { Shift } from '@marketplace/entities/shift/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import { ShiftsStore } from '@marketplace/staff/shifts/data-access';

/** The people you work with. */
@Service()
export class ColleaguesStore {
  private readonly usersLoader = inject(UserLoader);
  private readonly shiftsLoader = inject(ShiftLoader);
  private readonly repository = inject(UserRepository);
  private readonly shiftsStore = inject(ShiftsStore);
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.shiftsStore.refresh();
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
