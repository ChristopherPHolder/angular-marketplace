import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { ItemLoader } from '@marketplace/entities/item/data-access';
import { Item } from '@marketplace/entities/item/model';
import { RewardLoader } from '@marketplace/entities/reward/data-access';
import { Reward } from '@marketplace/entities/reward/model';

/** Finds what the catalog of rewards of a page show. */
@Service()
export class CatalogOfRewardsStore {
  private readonly rewardsLoader = inject(RewardLoader);
  private readonly itemsLoader = inject(ItemLoader);

  rewards(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Reward> | undefined> {
    return this.rewardsLoader.list(request);
  }

  reward(id: () => string | undefined): ResourceRef<Reward | undefined> {
    return this.rewardsLoader.one(id);
  }

  items(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Item> | undefined> {
    return this.itemsLoader.list(request);
  }

  item(id: () => string | undefined): ResourceRef<Item | undefined> {
    return this.itemsLoader.one(id);
  }
}
