import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import { Bid, BidDraft, BID_KIND } from '@marketplace/entities/bid/model';

/** The bids of the current market, from our own backend. */
@Service()
export class BidRepository extends KindRepository<Bid, BidDraft> {
  readonly kind = BID_KIND;
}
