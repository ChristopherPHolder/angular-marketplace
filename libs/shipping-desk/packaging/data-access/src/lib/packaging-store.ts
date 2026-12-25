import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Item, ItemDraft } from '@marketplace/entities/item/model';
import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';

/** Boxes and bags, and what goes in them. */
@Service()
export class PackagingStore extends KindStore<Item, ItemDraft> {
  protected readonly domain = 'shipping-desk/packaging';
  protected readonly loader = inject(ItemLoader);
  protected readonly repository = inject(ItemRepository);
  protected override readonly moves = ['approved', 'retired'] as const;
  readonly shipments = moreOf(ShipmentLoader);
  readonly shipment = oneOf(ShipmentLoader);
}
