import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Partner, PartnerDraft } from '@marketplace/entities/partner/model';
import {
  PartnerLoader,
  PartnerRepository,
} from '@marketplace/entities/partner/data-access';
import { ContractLoader } from '@marketplace/entities/contract/data-access';

/** Firms that carry the risk. */
@Service()
export class InsurerPartnersStore extends KindStore<Partner, PartnerDraft> {
  protected readonly domain = 'insurance/insurer-partners';
  protected readonly loader = inject(PartnerLoader);
  protected readonly repository = inject(PartnerRepository);
  protected override readonly moves = ['active', 'paused', 'ended'] as const;
  readonly contracts = moreOf(ContractLoader);
  readonly contract = oneOf(ContractLoader);
}
