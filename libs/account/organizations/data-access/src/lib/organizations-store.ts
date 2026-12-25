import { Service } from '@angular/core';
import {
  DomainStore,
  moreOf,
  oneOf,
} from '@marketplace/core/kinds/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** Buying for a company. */
@Service()
export class OrganizationsStore extends DomainStore {
  protected readonly domain = 'account/organizations';
  readonly orders = moreOf(OrderLoader);
  readonly order = oneOf(OrderLoader);
}
