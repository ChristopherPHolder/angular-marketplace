import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Till } from '@marketplace/entities/till/model';
import { TillRepository } from './till-repository';

/** Loads tills for a page, and follows what is asked for. */
@Service()
export class TillLoader extends KindLoader<Till> {
  protected readonly repository = inject(TillRepository);
}
