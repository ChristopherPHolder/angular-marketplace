import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import { CollectionLoader } from '@marketplace/entities/collection/data-access';

/** A corner of the market that belongs to one brand. */
@Service()
export class BrandStoresStore extends KindStore<Company, CompanyDraft> {
  protected readonly domain = 'merchandising/brand-stores';
  protected readonly loader = inject(CompanyLoader);
  protected readonly repository = inject(CompanyRepository);
  protected override readonly moves = ['active', 'paused', 'ended'] as const;
  readonly collections = moreOf(CollectionLoader);
  readonly collection = oneOf(CollectionLoader);
}
