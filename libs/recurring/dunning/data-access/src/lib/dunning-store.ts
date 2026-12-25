import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Payment, PaymentDraft } from '@marketplace/entities/payment/model';
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import { SubscriptionLoader } from '@marketplace/entities/subscription/data-access';

/** Getting failed renewal payments through. */
@Service()
export class DunningStore extends KindStore<Payment, PaymentDraft> {
  protected readonly domain = 'recurring/dunning';
  protected readonly loader = inject(PaymentLoader);
  protected readonly repository = inject(PaymentRepository);
  protected override readonly moves = ['paid', 'cancelled'] as const;
  readonly subscriptions = moreOf(SubscriptionLoader);
  readonly subscription = oneOf(SubscriptionLoader);
}
