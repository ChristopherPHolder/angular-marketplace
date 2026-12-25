import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Lot } from '@marketplace/entities/lot/model';
import { LotRepository } from './lot-repository';

/** Loads lots for a page, and follows what is asked for. */
@Service()
export class LotLoader extends KindLoader<Lot> {
  protected readonly repository = inject(LotRepository);
}
