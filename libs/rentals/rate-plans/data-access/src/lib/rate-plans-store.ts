import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { RateCard, RateCardDraft } from '@marketplace/entities/rate-card/model';
import {
  RateCardLoader,
  RateCardRepository,
} from '@marketplace/entities/rate-card/data-access';
import { AssetLoader } from '@marketplace/entities/asset/data-access';

/** What a day, a week and a month cost. */
@Service()
export class RatePlansStore extends KindStore<RateCard, RateCardDraft> {
  protected readonly domain = 'rentals/rate-plans';
  protected readonly loader = inject(RateCardLoader);
  protected readonly repository = inject(RateCardRepository);
  protected override readonly moves = ['active', 'retired'] as const;
  readonly assets = moreOf(AssetLoader);
  readonly asset = oneOf(AssetLoader);
}
