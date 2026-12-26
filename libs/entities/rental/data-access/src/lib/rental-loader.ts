import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Rental } from '@marketplace/entities/rental/model';
import { RentalRepository } from './rental-repository';

/** Loads rentals for a page, and follows what is asked for. */
@Service()
export class RentalLoader extends KindLoader<Rental> {
  protected readonly repository = inject(RentalRepository);
}
