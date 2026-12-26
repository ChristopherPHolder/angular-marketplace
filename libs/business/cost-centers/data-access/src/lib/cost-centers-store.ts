import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';

/** Where costs belong. */
@Service()
export class CostCentersStore extends KindStore<Company, CompanyDraft> {
  protected readonly domain = 'business/cost-centers';
  protected readonly loader = inject(CompanyLoader);
  protected readonly repository = inject(CompanyRepository);
}
