import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Payout,
  PayoutDraft,
  PAYOUT_KIND,
} from '@marketplace/entities/payout/model';

/** The payouts of the current market, from our own backend. */
@Service()
export class PayoutRepository extends KindRepository<Payout, PayoutDraft> {
  readonly kind = PAYOUT_KIND;
}
