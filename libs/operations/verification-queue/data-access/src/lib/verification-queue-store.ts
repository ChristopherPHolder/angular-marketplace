import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { NextStep } from '@marketplace/core/processes/util';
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
import { PeopleStore } from '@marketplace/operations/people/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<UserStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'blocked', label: 'Block', isFinal: true },
];

/** Checking who people are. */
@Service()
export class VerificationQueueStore {
  private readonly usersLoader = inject(UserLoader);
  private readonly repository = inject(UserRepository);
  private readonly notifications = inject(Notifications);
  private readonly people = inject(PeopleStore);
  private readonly version = signal(0);

  /** People, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    const found = this.usersLoader.list(request);
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('identity.submitted')();
    });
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
    if (status === 'active') {
      this.notifications.push({
        topic: 'identity.approved',
        text: 'We know who you are now. Your badge is on your profile.',
        tone: 'success',
      });
    }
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.people.refresh();
  }
}
