import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Bidder,
  BidderDraft,
  BIDDER_KIND,
} from '@marketplace/entities/bidder/model';

/** The bidders of the current market, from our own backend. */
@Service()
export class BidderRepository extends KindRepository<Bidder, BidderDraft> {
  readonly kind = BIDDER_KIND;
}
