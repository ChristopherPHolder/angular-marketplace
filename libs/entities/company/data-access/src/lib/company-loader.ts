import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Company } from '@marketplace/entities/company/model';
import { CompanyRepository } from './company-repository';

/** Loads companies for a page, and follows what is asked for. */
@Service()
export class CompanyLoader extends KindLoader<Company> {
  protected readonly repository = inject(CompanyRepository);
}
