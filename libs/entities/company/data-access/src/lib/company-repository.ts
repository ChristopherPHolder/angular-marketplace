import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Company,
  CompanyDraft,
  COMPANY_KIND,
} from '@marketplace/entities/company/model';

/** The companies of the current market, from our own backend. */
@Service()
export class CompanyRepository extends KindRepository<Company, CompanyDraft> {
  readonly kind = COMPANY_KIND;
}
