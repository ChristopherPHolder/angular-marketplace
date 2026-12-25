import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Item, ItemDraft } from '@marketplace/entities/item/model';
import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import { RecordsStore } from '@marketplace/compliance/records/data-access';
import { DocumentLoader } from '@marketplace/entities/document/data-access';

/** Things that must be safe to sell. */
@Service()
export class ProductSafetyStore extends KindStore<Item, ItemDraft> {
  protected readonly domain = 'compliance/product-safety';
  protected readonly loader = inject(ItemLoader);
  protected readonly repository = inject(ItemRepository);
  protected override readonly moves = ['approved', 'draft'] as const;
  protected override readonly leavesTracesIn = [inject(RecordsStore)];
  readonly documents = moreOf(DocumentLoader);
  readonly document = oneOf(DocumentLoader);
}
