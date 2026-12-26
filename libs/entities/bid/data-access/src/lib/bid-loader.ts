import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Bid } from '@marketplace/entities/bid/model';
import { BidRepository } from './bid-repository';

/** Loads bids for a page, and follows what is asked for. */
@Service()
export class BidLoader extends KindLoader<Bid> {
  protected readonly repository = inject(BidRepository);
}
