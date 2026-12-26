import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Payout, PayoutDraft } from '@marketplace/entities/payout/model';
import {
  PayoutLoader,
  PayoutRepository,
} from '@marketplace/entities/payout/data-access';
import { BalanceStore } from '@marketplace/earnings/balance/data-access';

/** Money on its way to the bank. */
@Service()
export class PayoutsStore extends KindStore<Payout, PayoutDraft> {
  protected readonly domain = 'earnings/payouts';
  protected readonly loader = inject(PayoutLoader);
  protected readonly repository = inject(PayoutRepository);
  protected override readonly moves = ['cancelled', 'scheduled'] as const;
  protected override readonly always = { side: 'selling' } as const;
  protected override readonly hears = ['payout.sent'];
  protected override readonly leavesTracesIn = [inject(BalanceStore)];
}
