import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { ContractLoader } from '@marketplace/entities/contract/data-access';
import { Contract } from '@marketplace/entities/contract/model';
import { PartnerLoader } from '@marketplace/entities/partner/data-access';
import { Partner } from '@marketplace/entities/partner/model';

/** Finds what the insurer partners of a page show. */
@Service()
export class InsurerPartnersStore {
  private readonly partnersLoader = inject(PartnerLoader);
  private readonly contractsLoader = inject(ContractLoader);

  partners(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Partner> | undefined> {
    return this.partnersLoader.list(request);
  }

  partner(id: () => string | undefined): ResourceRef<Partner | undefined> {
    return this.partnersLoader.one(id);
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
