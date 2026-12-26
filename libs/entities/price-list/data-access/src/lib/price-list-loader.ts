import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { PriceList } from '@marketplace/entities/price-list/model';
import { PriceListRepository } from './price-list-repository';

/** Loads price lists for a page, and follows what is asked for. */
@Service()
export class PriceListLoader extends KindLoader<PriceList> {
  protected readonly repository = inject(PriceListRepository);
}
