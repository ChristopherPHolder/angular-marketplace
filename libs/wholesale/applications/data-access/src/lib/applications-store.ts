import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Form, FormDraft } from '@marketplace/entities/form/model';
import {
  FormLoader,
  FormRepository,
} from '@marketplace/entities/form/data-access';
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** Businesses asking to become dealers. */
@Service()
export class ApplicationsStore extends KindStore<Form, FormDraft> {
  protected readonly domain = 'wholesale/applications';
  protected readonly loader = inject(FormLoader);
  protected readonly repository = inject(FormRepository);
  protected override readonly moves = ['open', 'closed'] as const;
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
