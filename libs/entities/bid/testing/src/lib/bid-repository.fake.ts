import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { BidRepository } from '@marketplace/entities/bid/data-access';
import { Bid, BidDraft, BID_KIND } from '@marketplace/entities/bid/model';
import { bidMother } from './bid.mother';

/** Keeps bids in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class BidRepositoryFake extends KindRepositoryFake<Bid, BidDraft> {
  readonly kind = BID_KIND;
  protected readonly mother = bidMother;
}

export function provideBidRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    BidRepositoryFake,
    { provide: BidRepository, useExisting: BidRepositoryFake },
  ]);
}
