import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { ItemRepository } from '@marketplace/entities/item/data-access';
import { Item, ItemDraft, ITEM_KIND } from '@marketplace/entities/item/model';
import { itemMother } from './item.mother';

/** Keeps items in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class ItemRepositoryFake extends KindRepositoryFake<Item, ItemDraft> {
  readonly kind = ITEM_KIND;
  protected readonly mother = itemMother;
}

export function provideItemRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ItemRepositoryFake,
    { provide: ItemRepository, useExisting: ItemRepositoryFake },
  ]);
}
