import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import { App, AppDraft, APP_KIND } from '@marketplace/entities/app/model';

/** The apps of the current market, from our own backend. */
@Service()
export class AppRepository extends KindRepository<App, AppDraft> {
  readonly kind = APP_KIND;
}
