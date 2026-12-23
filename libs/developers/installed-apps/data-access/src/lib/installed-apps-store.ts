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
import { AppStoreStore } from '@marketplace/developers/app-store/data-access';
import { AppLoader } from '@marketplace/entities/app/data-access';
import { App } from '@marketplace/entities/app/model';
import {
  InstalledAppLoader,
  InstalledAppRepository,
} from '@marketplace/entities/installed-app/data-access';
import {
  InstalledApp,
  InstalledAppDraft,
  InstalledAppStatus,
  nextInstalledAppStatuses,
} from '@marketplace/entities/installed-app/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<InstalledAppStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'paused', label: 'Pause' },
  { value: 'removed', label: 'undefined' },
];

/** Apps that work in your account. */
@Service()
export class InstalledAppsStore {
  private readonly installedAppsLoader = inject(InstalledAppLoader);
  private readonly appsLoader = inject(AppLoader);
  private readonly repository = inject(InstalledAppRepository);
  private readonly appStore = inject(AppStoreStore);
  private readonly version = signal(0);

  /** Installed apps, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<InstalledApp> | undefined> {
    const found = this.installedAppsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<InstalledApp | undefined> {
    return this.installedAppsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'active' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(installedApp: InstalledApp): readonly NextStep<InstalledAppStatus>[] {
    const next = nextInstalledAppStatuses(installedApp);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    installedApp: InstalledApp,
    status: InstalledAppStatus,
  ): Promise<InstalledApp> {
    const moved = await this.repository.change(installedApp.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: InstalledAppDraft): Promise<InstalledApp> {
    const installedApp = await this.repository.create(draft);
    this.refresh();
    return installedApp;
  }

  async change(
    id: string,
    changes: Partial<InstalledAppDraft>,
  ): Promise<InstalledApp> {
    const installedApp = await this.repository.change(id, changes);
    this.refresh();
    return installedApp;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.appStore.refresh();
  }

  apps(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<App> | undefined> {
    return this.appsLoader.list(request);
  }

  app(id: () => string | undefined): ResourceRef<App | undefined> {
    return this.appsLoader.one(id);
  }
}
