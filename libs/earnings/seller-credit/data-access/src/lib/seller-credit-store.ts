import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Payout, PayoutDraft } from '@marketplace/entities/payout/model';
import {
  PayoutLoader,
  PayoutRepository,
} from '@marketplace/entities/payout/data-access';
import { BalanceStore } from '@marketplace/earnings/balance/data-access';

/** Money before the sale. */
@Service()
export class SellerCreditStore extends KindStore<Payout, PayoutDraft> {
  protected readonly domain = 'earnings/seller-credit';
  protected readonly loader = inject(PayoutLoader);
  protected readonly repository = inject(PayoutRepository);
  protected override readonly always = { side: 'selling' } as const;
  protected override readonly leavesTracesIn = [inject(BalanceStore)];
}
