import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Bidder } from '@marketplace/entities/bidder/model';
import { BidderRepository } from './bidder-repository';

/** Loads bidders for a page, and follows what is asked for. */
@Service()
export class BidderLoader extends KindLoader<Bidder> {
  protected readonly repository = inject(BidderRepository);
}
