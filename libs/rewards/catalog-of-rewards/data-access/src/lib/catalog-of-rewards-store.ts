import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Reward, RewardDraft } from '@marketplace/entities/reward/model';
import {
  RewardLoader,
  RewardRepository,
} from '@marketplace/entities/reward/data-access';
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** What points can buy. */
@Service()
export class CatalogOfRewardsStore extends KindStore<Reward, RewardDraft> {
  protected readonly domain = 'rewards/catalog-of-rewards';
  protected readonly loader = inject(RewardLoader);
  protected readonly repository = inject(RewardRepository);
  protected override readonly moves = ['paused'] as const;
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
