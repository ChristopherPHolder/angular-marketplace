import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Catalog, CatalogDraft } from '@marketplace/entities/catalog/model';
import {
  CatalogLoader,
  CatalogRepository,
} from '@marketplace/entities/catalog/data-access';
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** Price lists with pictures that dealers order from. */
@Service()
export class LineSheetsStore extends KindStore<Catalog, CatalogDraft> {
  protected readonly domain = 'wholesale/line-sheets';
  protected readonly loader = inject(CatalogLoader);
  protected readonly repository = inject(CatalogRepository);
  protected override readonly moves = ['published', 'archived'] as const;
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
