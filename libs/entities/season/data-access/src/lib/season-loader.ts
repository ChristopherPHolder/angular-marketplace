import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Season } from '@marketplace/entities/season/model';
import { SeasonRepository } from './season-repository';

/** Loads season tickets for a page, and follows what is asked for. */
@Service()
export class SeasonLoader extends KindLoader<Season> {
  protected readonly repository = inject(SeasonRepository);
}
