import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Item, ItemDraft } from '@marketplace/entities/item/model';
import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** Improving product texts. */
@Service()
export class ContentEnrichmentStore extends KindStore<Item, ItemDraft> {
  protected readonly domain = 'catalog-ops/content-enrichment';
  protected readonly loader = inject(ItemLoader);
  protected readonly repository = inject(ItemRepository);
  protected override readonly moves = ['review', 'approved'] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
