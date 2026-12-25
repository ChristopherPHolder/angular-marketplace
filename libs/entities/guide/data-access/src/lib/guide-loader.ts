import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Guide } from '@marketplace/entities/guide/model';
import { GuideRepository } from './guide-repository';

/** Loads guides for a page, and follows what is asked for. */
@Service()
export class GuideLoader extends KindLoader<Guide> {
  protected readonly repository = inject(GuideRepository);
}
