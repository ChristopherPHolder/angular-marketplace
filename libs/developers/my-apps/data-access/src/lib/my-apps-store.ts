import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { App, AppDraft } from '@marketplace/entities/app/model';
import {
  AppLoader,
  AppRepository,
} from '@marketplace/entities/app/data-access';

/** Apps you built. */
@Service()
export class MyAppsStore extends KindStore<App, AppDraft> {
  protected readonly domain = 'developers/my-apps';
  protected readonly loader = inject(AppLoader);
  protected readonly repository = inject(AppRepository);
  protected override readonly moves = ['live', 'paused'] as const;
}
