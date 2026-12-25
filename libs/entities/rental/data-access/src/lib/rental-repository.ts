import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Rental,
  RentalDraft,
  RENTAL_KIND,
} from '@marketplace/entities/rental/model';

/** The rentals of the current market, from our own backend. */
@Service()
export class RentalRepository extends KindRepository<Rental, RentalDraft> {
  readonly kind = RENTAL_KIND;
}
