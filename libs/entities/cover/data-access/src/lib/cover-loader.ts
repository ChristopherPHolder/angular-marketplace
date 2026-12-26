import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Cover } from '@marketplace/entities/cover/model';
import { CoverRepository } from './cover-repository';

/** Loads covers for a page, and follows what is asked for. */
@Service()
export class CoverLoader extends KindLoader<Cover> {
  protected readonly repository = inject(CoverRepository);
}
