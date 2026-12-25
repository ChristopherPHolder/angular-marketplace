import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Item, ItemDraft } from '@marketplace/entities/item/model';
import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import { CategoryLoader } from '@marketplace/entities/category/data-access';

/** Sizes and colours of one product. */
@Service()
export class VariantsStore extends KindStore<Item, ItemDraft> {
  protected readonly domain = 'catalog-ops/variants';
  protected readonly loader = inject(ItemLoader);
  protected readonly repository = inject(ItemRepository);
  protected override readonly moves = ['approved', 'retired'] as const;
  readonly categories = moreOf(CategoryLoader);
  readonly category = oneOf(CategoryLoader);
}
