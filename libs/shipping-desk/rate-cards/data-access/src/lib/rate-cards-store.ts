import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { RateCard, RateCardDraft } from '@marketplace/entities/rate-card/model';
import {
  RateCardLoader,
  RateCardRepository,
} from '@marketplace/entities/rate-card/data-access';
import { CarrierLoader } from '@marketplace/entities/carrier/data-access';

/** What each carrier charges. */
@Service()
export class RateCardsStore extends KindStore<RateCard, RateCardDraft> {
  protected readonly domain = 'shipping-desk/rate-cards';
  protected readonly loader = inject(RateCardLoader);
  protected readonly repository = inject(RateCardRepository);
  protected override readonly moves = ['active', 'retired'] as const;
  readonly carriers = moreOf(CarrierLoader);
  readonly carrier = oneOf(CarrierLoader);
}
