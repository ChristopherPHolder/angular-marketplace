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
  GoalLoader,
  GoalRepository,
} from '@marketplace/entities/goal/data-access';
import { Goal, GoalDraft } from '@marketplace/entities/goal/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';

/** Targets for each seller. */
@Service()
export class QuotasStore {
  private readonly goalsLoader = inject(GoalLoader);
  private readonly usersLoader = inject(UserLoader);
  private readonly repository = inject(GoalRepository);
  private readonly version = signal(0);

  /** Goals, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Goal> | undefined> {
    const found = this.goalsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Goal | undefined> {
    return this.goalsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'on-track' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: GoalDraft): Promise<Goal> {
    const goal = await this.repository.create(draft);
    this.refresh();
    return goal;
  }

  async change(id: string, changes: Partial<GoalDraft>): Promise<Goal> {
    const goal = await this.repository.change(id, changes);
    this.refresh();
    return goal;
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
