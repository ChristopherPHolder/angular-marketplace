import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Partner, PartnerDraft } from '@marketplace/entities/partner/model';
import {
  PartnerLoader,
  PartnerRepository,
} from '@marketplace/entities/partner/data-access';
import { RateCardLoader } from '@marketplace/entities/rate-card/data-access';

/** Companies that move our customers' money. */
@Service()
export class PaymentProvidersStore extends KindStore<Partner, PartnerDraft> {
  protected readonly domain = 'treasury/payment-providers';
  protected readonly loader = inject(PartnerLoader);
  protected readonly repository = inject(PartnerRepository);
  protected override readonly moves = ['active', 'paused', 'ended'] as const;
  readonly rateCards = moreOf(RateCardLoader);
  readonly rateCard = oneOf(RateCardLoader);
}
