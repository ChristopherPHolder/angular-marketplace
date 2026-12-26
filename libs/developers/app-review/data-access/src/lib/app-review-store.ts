import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { App, AppDraft } from '@marketplace/entities/app/model';
import {
  AppLoader,
  AppRepository,
} from '@marketplace/entities/app/data-access';

/** Looking at apps before anybody gets them. */
@Service()
export class AppReviewStore extends KindStore<App, AppDraft> {
  protected readonly domain = 'developers/app-review';
  protected readonly loader = inject(AppLoader);
  protected readonly repository = inject(AppRepository);
  protected override readonly moves = ['live', 'rejected'] as const;
}
