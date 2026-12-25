import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Item, ItemDraft } from '@marketplace/entities/item/model';
import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import { PlanLoader } from '@marketplace/entities/plan/data-access';

/** Bringing new goods in with no history to lean on. */
@Service()
export class NewProductsStore extends KindStore<Item, ItemDraft> {
  protected readonly domain = 'planning/new-products';
  protected readonly loader = inject(ItemLoader);
  protected readonly repository = inject(ItemRepository);
  protected override readonly moves = [
    'review',
    'approved',
    'retired',
  ] as const;
  readonly plans = moreOf(PlanLoader);
  readonly chosenPlan = oneOf(PlanLoader);
}
