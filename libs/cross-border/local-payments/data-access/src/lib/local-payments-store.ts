import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Payment, PaymentDraft } from '@marketplace/entities/payment/model';
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import { MarketLoader } from '@marketplace/entities/market/data-access';

/** How buyers in each country like to pay. */
@Service()
export class LocalPaymentsStore extends KindStore<Payment, PaymentDraft> {
  protected readonly domain = 'cross-border/local-payments';
  protected readonly loader = inject(PaymentLoader);
  protected readonly repository = inject(PaymentRepository);
  protected override readonly moves = [
    'authorized',
    'paid',
    'cancelled',
  ] as const;
  readonly markets = moreOf(MarketLoader);
  readonly tradingMarket = oneOf(MarketLoader);
}
