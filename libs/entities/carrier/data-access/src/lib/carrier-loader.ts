import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Carrier } from '@marketplace/entities/carrier/model';
import { CarrierRepository } from './carrier-repository';

/** Loads carriers for a page, and follows what is asked for. */
@Service()
export class CarrierLoader extends KindLoader<Carrier> {
  protected readonly repository = inject(CarrierRepository);
}
