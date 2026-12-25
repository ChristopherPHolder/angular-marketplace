import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** Your biggest customers. */
@Service()
export class KeyAccountsStore extends KindStore<Company, CompanyDraft> {
  protected readonly domain = 'customers/key-accounts';
  protected readonly loader = inject(CompanyLoader);
  protected readonly repository = inject(CompanyRepository);
  protected override readonly moves = ['active', 'paused', 'ended'] as const;
  readonly orders = moreOf(OrderLoader);
  readonly order = oneOf(OrderLoader);
}
