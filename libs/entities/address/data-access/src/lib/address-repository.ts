import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Address,
  AddressDraft,
  ADDRESS_KIND,
} from '@marketplace/entities/address/model';

/** The addresses of the current market, from our own backend. */
@Service()
export class AddressRepository extends KindRepository<Address, AddressDraft> {
  readonly kind = ADDRESS_KIND;
}
