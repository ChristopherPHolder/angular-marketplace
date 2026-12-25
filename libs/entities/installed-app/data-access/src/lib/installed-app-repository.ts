import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  InstalledApp,
  InstalledAppDraft,
  INSTALLED_APP_KIND,
} from '@marketplace/entities/installed-app/model';

/** The installed apps of the current market, from our own backend. */
@Service()
export class InstalledAppRepository extends KindRepository<
  InstalledApp,
  InstalledAppDraft
> {
  readonly kind = INSTALLED_APP_KIND;
}
