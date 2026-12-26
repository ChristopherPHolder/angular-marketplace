import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Goal, GoalDraft } from '@marketplace/entities/goal/model';
import {
  GoalLoader,
  GoalRepository,
} from '@marketplace/entities/goal/data-access';
import { StockItemLoader } from '@marketplace/entities/stock-item/data-access';

/** How much stock each item should have. */
@Service()
export class InventoryTargetsStore extends KindStore<Goal, GoalDraft> {
  protected readonly domain = 'planning/inventory-targets';
  protected readonly loader = inject(GoalLoader);
  protected readonly repository = inject(GoalRepository);
  protected override readonly moves = [
    'at-risk',
    'reached',
    'dropped',
  ] as const;
  readonly stockItems = moreOf(StockItemLoader);
  readonly stockItem = oneOf(StockItemLoader);
}
