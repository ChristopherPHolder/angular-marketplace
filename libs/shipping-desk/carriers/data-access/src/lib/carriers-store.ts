import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Carrier, CarrierDraft } from '@marketplace/entities/carrier/model';
import {
  CarrierLoader,
  CarrierRepository,
} from '@marketplace/entities/carrier/data-access';
import { ContractLoader } from '@marketplace/entities/contract/data-access';

/** The firms that carry our parcels. */
@Service()
export class CarriersStore extends KindStore<Carrier, CarrierDraft> {
  protected readonly domain = 'shipping-desk/carriers';
  protected readonly loader = inject(CarrierLoader);
  protected readonly repository = inject(CarrierRepository);
  protected override readonly moves = ['active', 'paused'] as const;
  readonly contracts = moreOf(ContractLoader);
  readonly contract = oneOf(ContractLoader);
}
