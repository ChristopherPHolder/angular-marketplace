import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { AddressRepository } from '@marketplace/entities/address/data-access';
import {
  Address,
  AddressDraft,
  ADDRESS_KIND,
} from '@marketplace/entities/address/model';
import { addressMother } from './address.mother';

/** Keeps addresses in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class AddressRepositoryFake extends KindRepositoryFake<
  Address,
  AddressDraft
> {
  readonly kind = ADDRESS_KIND;
  protected readonly mother = addressMother;
}

export function provideAddressRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    AddressRepositoryFake,
    { provide: AddressRepository, useExisting: AddressRepositoryFake },
  ]);
}
