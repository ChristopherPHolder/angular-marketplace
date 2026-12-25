import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  SourceConnection,
  SourceConnectionDraft,
} from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionLoader,
  SourceConnectionRepository,
} from '@marketplace/entities/source-connection/data-access';
import { ItemsStore } from '@marketplace/product-data/items/data-access';
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** Where product data goes. */
@Service()
export class OutletsStore extends KindStore<
  SourceConnection,
  SourceConnectionDraft
> {
  protected readonly domain = 'product-data/outlets';
  protected readonly loader = inject(SourceConnectionLoader);
  protected readonly repository = inject(SourceConnectionRepository);
  protected override readonly moves = ['off', 'connected'] as const;
  protected override readonly leavesTracesIn = [inject(ItemsStore)];
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
