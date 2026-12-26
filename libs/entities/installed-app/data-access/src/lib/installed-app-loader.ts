import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { InstalledApp } from '@marketplace/entities/installed-app/model';
import { InstalledAppRepository } from './installed-app-repository';

/** Loads installed apps for a page, and follows what is asked for. */
@Service()
export class InstalledAppLoader extends KindLoader<InstalledApp> {
  protected readonly repository = inject(InstalledAppRepository);
}
