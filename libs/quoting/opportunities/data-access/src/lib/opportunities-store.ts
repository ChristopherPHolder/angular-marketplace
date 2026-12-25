import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import { QuoteLoader } from '@marketplace/entities/quote/data-access';

/** Possible sales before there is a quote. */
@Service()
export class OpportunitiesStore extends KindStore<Company, CompanyDraft> {
  protected readonly domain = 'quoting/opportunities';
  protected readonly loader = inject(CompanyLoader);
  protected readonly repository = inject(CompanyRepository);
  protected override readonly moves = ['prospect', 'active', 'ended'] as const;
  readonly quotes = moreOf(QuoteLoader);
  readonly quote = oneOf(QuoteLoader);
}
