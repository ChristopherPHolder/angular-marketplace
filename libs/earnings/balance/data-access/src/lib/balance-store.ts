import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Payment, PaymentDraft } from '@marketplace/entities/payment/model';
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';

/** What a seller has in their account. */
@Service()
export class BalanceStore extends KindStore<Payment, PaymentDraft> {
  protected readonly domain = 'earnings/balance';
  protected readonly loader = inject(PaymentLoader);
  protected readonly repository = inject(PaymentRepository);
  protected override readonly always = { side: 'selling' } as const;
}
