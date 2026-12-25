import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  InstalledApp,
  InstalledAppDraft,
} from '@marketplace/entities/installed-app/model';
import {
  InstalledAppLoader,
  InstalledAppRepository,
} from '@marketplace/entities/installed-app/data-access';
import { AppStoreStore } from '@marketplace/developers/app-store/data-access';
import { AppLoader } from '@marketplace/entities/app/data-access';

/** Apps that work in your account. */
@Service()
export class InstalledAppsStore extends KindStore<
  InstalledApp,
  InstalledAppDraft
> {
  protected readonly domain = 'developers/installed-apps';
  protected readonly loader = inject(InstalledAppLoader);
  protected readonly repository = inject(InstalledAppRepository);
  protected override readonly moves = ['active', 'paused', 'removed'] as const;
  protected override readonly leavesTracesIn = [inject(AppStoreStore)];
  readonly apps = moreOf(AppLoader);
  readonly app = oneOf(AppLoader);
}
