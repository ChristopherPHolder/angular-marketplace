import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Claim,
  ClaimDraft,
  CLAIM_KIND,
} from '@marketplace/entities/claim/model';

/** The claims of the current market, from our own backend. */
@Service()
export class ClaimRepository extends KindRepository<Claim, ClaimDraft> {
  readonly kind = CLAIM_KIND;
}
