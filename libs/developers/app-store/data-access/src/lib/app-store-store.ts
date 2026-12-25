import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { App, AppDraft } from '@marketplace/entities/app/model';
import {
  AppLoader,
  AppRepository,
} from '@marketplace/entities/app/data-access';
import { InstalledAppLoader } from '@marketplace/entities/installed-app/data-access';

/** Apps others built, to add to your account. */
@Service()
export class AppStoreStore extends KindStore<App, AppDraft> {
  protected readonly domain = 'developers/app-store';
  protected readonly loader = inject(AppLoader);
  protected readonly repository = inject(AppRepository);
  readonly installedApps = moreOf(InstalledAppLoader);
  readonly installedApp = oneOf(InstalledAppLoader);
}
