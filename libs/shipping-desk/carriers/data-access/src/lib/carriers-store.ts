import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { CarrierLoader } from '@marketplace/entities/carrier/data-access';
import { Carrier } from '@marketplace/entities/carrier/model';
import { ContractLoader } from '@marketplace/entities/contract/data-access';
import { Contract } from '@marketplace/entities/contract/model';

/** Finds what the carriers of a page show. */
@Service()
export class CarriersStore {
  private readonly carriersLoader = inject(CarrierLoader);
  private readonly contractsLoader = inject(ContractLoader);

  carriers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Carrier> | undefined> {
    return this.carriersLoader.list(request);
  }

  carrier(id: () => string | undefined): ResourceRef<Carrier | undefined> {
    return this.carriersLoader.one(id);
  }

  contracts(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Contract> | undefined> {
    return this.contractsLoader.list(request);
  }

  contract(id: () => string | undefined): ResourceRef<Contract | undefined> {
    return this.contractsLoader.one(id);
  }
}
