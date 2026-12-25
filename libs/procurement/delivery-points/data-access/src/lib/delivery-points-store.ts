import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Address, AddressDraft } from '@marketplace/entities/address/model';
import {
  AddressLoader,
  AddressRepository,
} from '@marketplace/entities/address/data-access';
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** Places where goods are dropped off. */
@Service()
export class DeliveryPointsStore extends KindStore<Address, AddressDraft> {
  protected readonly domain = 'procurement/delivery-points';
  protected readonly loader = inject(AddressLoader);
  protected readonly repository = inject(AddressRepository);
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
