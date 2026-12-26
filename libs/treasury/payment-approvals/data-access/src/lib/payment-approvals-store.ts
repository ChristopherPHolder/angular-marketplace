import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Payment, PaymentDraft } from '@marketplace/entities/payment/model';
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import { ApprovalRuleLoader } from '@marketplace/entities/approval-rule/data-access';

/** A second look before money leaves. */
@Service()
export class PaymentApprovalsStore extends KindStore<Payment, PaymentDraft> {
  protected readonly domain = 'treasury/payment-approvals';
  protected readonly loader = inject(PaymentLoader);
  protected readonly repository = inject(PaymentRepository);
  protected override readonly moves = [
    'authorized',
    'paid',
    'cancelled',
  ] as const;
  readonly approvalRules = moreOf(ApprovalRuleLoader);
  readonly approvalRule = oneOf(ApprovalRuleLoader);
}
