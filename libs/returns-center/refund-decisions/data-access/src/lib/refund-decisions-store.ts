import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Payment, PaymentDraft } from '@marketplace/entities/payment/model';
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import { ClaimLoader } from '@marketplace/entities/claim/data-access';

/** How much money goes back. */
@Service()
export class RefundDecisionsStore extends KindStore<Payment, PaymentDraft> {
  protected readonly domain = 'returns-center/refund-decisions';
  protected readonly loader = inject(PaymentLoader);
  protected readonly repository = inject(PaymentRepository);
  protected override readonly moves = ['refunded', 'partly-refunded'] as const;
  readonly claims = moreOf(ClaimLoader);
  readonly claim = oneOf(ClaimLoader);
}
