import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** Protecting brands from misuse. */
@Service()
export class BrandRegistryStore extends KindStore<Company, CompanyDraft> {
  protected readonly domain = 'catalog-ops/brand-registry';
  protected readonly loader = inject(CompanyLoader);
  protected readonly repository = inject(CompanyRepository);
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
