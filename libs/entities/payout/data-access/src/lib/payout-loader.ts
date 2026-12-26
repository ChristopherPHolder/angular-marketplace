import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Payout } from '@marketplace/entities/payout/model';
import { PayoutRepository } from './payout-repository';

/** Loads payouts for a page, and follows what is asked for. */
@Service()
export class PayoutLoader extends KindLoader<Payout> {
  protected readonly repository = inject(PayoutRepository);
}
