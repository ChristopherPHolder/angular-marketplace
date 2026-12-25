import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  RateCard,
  RateCardDraft,
  RATE_CARD_KIND,
} from '@marketplace/entities/rate-card/model';

/** The rate cards of the current market, from our own backend. */
@Service()
export class RateCardRepository extends KindRepository<
  RateCard,
  RateCardDraft
> {
  readonly kind = RATE_CARD_KIND;
}
