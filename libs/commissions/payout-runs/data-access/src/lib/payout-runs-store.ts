import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Payout, PayoutDraft } from '@marketplace/entities/payout/model';
import {
  PayoutLoader,
  PayoutRepository,
} from '@marketplace/entities/payout/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** Money going out to sellers. */
@Service()
export class PayoutRunsStore extends KindStore<Payout, PayoutDraft> {
  protected readonly domain = 'commissions/payout-runs';
  protected readonly loader = inject(PayoutLoader);
  protected readonly repository = inject(PayoutRepository);
  protected override readonly moves = [
    'held',
    'scheduled',
    'cancelled',
    'sent',
  ] as const;
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
}
