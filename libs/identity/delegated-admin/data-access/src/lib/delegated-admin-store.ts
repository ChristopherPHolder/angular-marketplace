import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import { RoleLoader } from '@marketplace/entities/role/data-access';

/** Companies that manage their own people. */
@Service()
export class DelegatedAdminStore extends KindStore<Company, CompanyDraft> {
  protected readonly domain = 'identity/delegated-admin';
  protected readonly loader = inject(CompanyLoader);
  protected readonly repository = inject(CompanyRepository);
  protected override readonly moves = ['active', 'paused'] as const;
  readonly roles = moreOf(RoleLoader);
  readonly role = oneOf(RoleLoader);
}
