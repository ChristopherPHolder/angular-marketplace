import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** The company itself and the accounts under it. */
@Service()
export class HomeStore extends KindStore<Company, CompanyDraft> {
  protected readonly domain = 'organization/home';
  protected readonly loader = inject(CompanyLoader);
  protected readonly repository = inject(CompanyRepository);
  protected override readonly moves = ['active', 'paused'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
