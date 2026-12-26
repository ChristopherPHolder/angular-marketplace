import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import { Item, ItemDraft, ITEM_KIND } from '@marketplace/entities/item/model';

/** The items of the current market, from our own backend. */
@Service()
export class ItemRepository extends KindRepository<Item, ItemDraft> {
  readonly kind = ITEM_KIND;
}
