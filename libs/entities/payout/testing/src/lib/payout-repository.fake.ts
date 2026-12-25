import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { PayoutRepository } from '@marketplace/entities/payout/data-access';
import {
  Payout,
  PayoutDraft,
  PAYOUT_KIND,
} from '@marketplace/entities/payout/model';
import { payoutMother } from './payout.mother';

/** Keeps payouts in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class PayoutRepositoryFake extends KindRepositoryFake<
  Payout,
  PayoutDraft
> {
  readonly kind = PAYOUT_KIND;
  protected readonly mother = payoutMother;
}

export function providePayoutRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    PayoutRepositoryFake,
    { provide: PayoutRepository, useExisting: PayoutRepositoryFake },
  ]);
}
