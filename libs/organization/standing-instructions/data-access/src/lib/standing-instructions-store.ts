import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import { DocumentLoader } from '@marketplace/entities/document/data-access';

/** Rules every order to your company should follow. */
@Service()
export class StandingInstructionsStore extends KindStore<
  Company,
  CompanyDraft
> {
  protected readonly domain = 'organization/standing-instructions';
  protected readonly loader = inject(CompanyLoader);
  protected readonly repository = inject(CompanyRepository);
  readonly documents = moreOf(DocumentLoader);
  readonly document = oneOf(DocumentLoader);
}
