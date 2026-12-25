import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { ClaimRepository } from '@marketplace/entities/claim/data-access';
import {
  Claim,
  ClaimDraft,
  CLAIM_KIND,
} from '@marketplace/entities/claim/model';
import { claimMother } from './claim.mother';

/** Keeps claims in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class ClaimRepositoryFake extends KindRepositoryFake<Claim, ClaimDraft> {
  readonly kind = CLAIM_KIND;
  protected readonly mother = claimMother;
}

export function provideClaimRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ClaimRepositoryFake,
    { provide: ClaimRepository, useExisting: ClaimRepositoryFake },
  ]);
}
