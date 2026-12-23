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
  AppLoader,
  AppRepository,
} from '@marketplace/entities/app/data-access';
import {
  App,
  AppDraft,
  AppStatus,
  nextAppStatuses,
} from '@marketplace/entities/app/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<AppStatus>[] = [
  { value: 'live', label: 'Put it online' },
  { value: 'rejected', label: 'Reject', isFinal: true },
];

/** Looking at apps before anybody gets them. */
@Service()
export class AppReviewStore {
  private readonly appsLoader = inject(AppLoader);
  private readonly repository = inject(AppRepository);
  private readonly version = signal(0);

  /** Apps, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<App> | undefined> {
    const found = this.appsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<App | undefined> {
    return this.appsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(app: App): readonly NextStep<AppStatus>[] {
    const next = nextAppStatuses(app);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(app: App, status: AppStatus): Promise<App> {
    const moved = await this.repository.change(app.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: AppDraft): Promise<App> {
    const app = await this.repository.create(draft);
    this.refresh();
    return app;
  }

  async change(id: string, changes: Partial<AppDraft>): Promise<App> {
    const app = await this.repository.change(id, changes);
    this.refresh();
    return app;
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
