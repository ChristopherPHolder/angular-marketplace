import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import { ContractLoader } from '@marketplace/entities/contract/data-access';

/** The businesses that may buy in quantity. */
@Service()
export class DealersStore extends KindStore<Company, CompanyDraft> {
  protected readonly domain = 'wholesale/dealers';
  protected readonly loader = inject(CompanyLoader);
  protected readonly repository = inject(CompanyRepository);
  protected override readonly moves = ['active', 'paused', 'ended'] as const;
  readonly contracts = moreOf(ContractLoader);
  readonly contract = oneOf(ContractLoader);
}
