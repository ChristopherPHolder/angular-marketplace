import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Address } from '@marketplace/entities/address/model';
import { AddressRepository } from './address-repository';

/** Loads addresses for a page, and follows what is asked for. */
@Service()
export class AddressLoader extends KindLoader<Address> {
  protected readonly repository = inject(AddressRepository);
}
