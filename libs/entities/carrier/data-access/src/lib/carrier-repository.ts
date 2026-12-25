import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Carrier,
  CarrierDraft,
  CARRIER_KIND,
} from '@marketplace/entities/carrier/model';

/** The carriers of the current market, from our own backend. */
@Service()
export class CarrierRepository extends KindRepository<Carrier, CarrierDraft> {
  readonly kind = CARRIER_KIND;
}
