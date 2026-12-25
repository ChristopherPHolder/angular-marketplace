import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Item } from '@marketplace/entities/item/model';
import { ItemRepository } from './item-repository';

/** Loads items for a page, and follows what is asked for. */
@Service()
export class ItemLoader extends KindLoader<Item> {
  protected readonly repository = inject(ItemRepository);
}
