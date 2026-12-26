import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Partner, PartnerDraft } from '@marketplace/entities/partner/model';
import {
  PartnerLoader,
  PartnerRepository,
} from '@marketplace/entities/partner/data-access';
import { QuoteLoader } from '@marketplace/entities/quote/data-access';

/** Helpers that sellers can hire. */
@Service()
export class ManagedServicesStore extends KindStore<Partner, PartnerDraft> {
  protected readonly domain = 'seller-relations/managed-services';
  protected readonly loader = inject(PartnerLoader);
  protected readonly repository = inject(PartnerRepository);
  protected override readonly moves = ['active', 'paused', 'ended'] as const;
  readonly quotes = moreOf(QuoteLoader);
  readonly quote = oneOf(QuoteLoader);
}
