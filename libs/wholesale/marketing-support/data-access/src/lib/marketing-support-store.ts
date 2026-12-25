import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Budget, BudgetDraft } from '@marketplace/entities/budget/model';
import {
  BudgetLoader,
  BudgetRepository,
} from '@marketplace/entities/budget/data-access';
import { MediaAssetLoader } from '@marketplace/entities/media-asset/data-access';

/** Money and material for dealers who advertise with us. */
@Service()
export class MarketingSupportStore extends KindStore<Budget, BudgetDraft> {
  protected readonly domain = 'wholesale/marketing-support';
  protected readonly loader = inject(BudgetLoader);
  protected readonly repository = inject(BudgetRepository);
  protected override readonly moves = ['active', 'closed'] as const;
  readonly mediaAssets = moreOf(MediaAssetLoader);
  readonly mediaAsset = oneOf(MediaAssetLoader);
}
