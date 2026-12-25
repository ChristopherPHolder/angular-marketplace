import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Item, ItemDraft } from '@marketplace/entities/item/model';
import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import { CategoryLoader } from '@marketplace/entities/category/data-access';

/** The customs code of every product. */
@Service()
export class CommodityCodesStore extends KindStore<Item, ItemDraft> {
  protected readonly domain = 'cross-border/commodity-codes';
  protected readonly loader = inject(ItemLoader);
  protected readonly repository = inject(ItemRepository);
  protected override readonly moves = [
    'review',
    'approved',
    'retired',
  ] as const;
  readonly categories = moreOf(CategoryLoader);
  readonly category = oneOf(CategoryLoader);
}
