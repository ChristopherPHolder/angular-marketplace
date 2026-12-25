import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Address, AddressDraft } from '@marketplace/entities/address/model';
import {
  AddressLoader,
  AddressRepository,
} from '@marketplace/entities/address/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Where it is. */
@Service()
export class LocationStore extends KindStore<Address, AddressDraft> {
  protected readonly domain = 'listing/location';
  protected readonly loader = inject(AddressLoader);
  protected readonly repository = inject(AddressRepository);
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
