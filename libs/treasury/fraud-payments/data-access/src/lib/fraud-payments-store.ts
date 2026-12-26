import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  AbuseReport,
  AbuseReportDraft,
} from '@marketplace/entities/abuse-report/model';
import {
  AbuseReportLoader,
  AbuseReportRepository,
} from '@marketplace/entities/abuse-report/data-access';
import { PaymentLoader } from '@marketplace/entities/payment/data-access';

/** Payments that look wrong. */
@Service()
export class FraudPaymentsStore extends KindStore<
  AbuseReport,
  AbuseReportDraft
> {
  protected readonly domain = 'treasury/fraud-payments';
  protected readonly loader = inject(AbuseReportLoader);
  protected readonly repository = inject(AbuseReportRepository);
  protected override readonly moves = [
    'investigating',
    'action-taken',
    'dismissed',
  ] as const;
  readonly payments = moreOf(PaymentLoader);
  readonly payment = oneOf(PaymentLoader);
}
