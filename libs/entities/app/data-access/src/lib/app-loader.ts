import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { App } from '@marketplace/entities/app/model';
import { AppRepository } from './app-repository';

/** Loads apps for a page, and follows what is asked for. */
@Service()
export class AppLoader extends KindLoader<App> {
  protected readonly repository = inject(AppRepository);
}
