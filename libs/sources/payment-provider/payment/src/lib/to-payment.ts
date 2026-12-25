import { ourWord } from '@marketplace/core/sources/util';
import {
  Charge,
  ChargeInput,
  fromOwnId,
  fromMinor,
  toMinor,
  fromSeconds,
} from '@marketplace/sources/payment-provider/connection';
import type {
  Payment,
  PaymentDraft,
} from '@marketplace/entities/payment/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Payment['status'], string>> = {
  pending: 'requires_action',
  authorized: 'requires_capture',
  paid: 'succeeded',
  'partly-refunded': 'partially_refunded',
  refunded: 'refunded',
  disputed: 'disputed',
  failed: 'failed',
  cancelled: 'canceled',
};
const PURPOSE_WORDS: Readonly<Record<Payment['purpose'], string>> = {
  order: 'order',
  deposit: 'deposit',
  subscription: 'subscription',
  'gift-card': 'gift_card',
  auction: 'auction',
};
const METHOD_WORDS: Readonly<Record<Payment['method'], string>> = {
  card: 'card',
  'bank-transfer': 'bank_debit',
  wallet: 'wallet',
  'gift-card': 'voucher',
  installments: 'pay_later',
};

/** Money somebody paid, or is about to. As a payment of ours. */
export function toPayment(charge: Charge): Payment {
  return {
    id: fromOwnId(charge.id),
    status: ourWord(STATUS_WORDS, charge.status, 'pending'),
    reference: charge.reference,
    orderId: charge.order_ref ?? undefined,
    orderName: charge.order_number ?? undefined,
    payerId: charge.customer_id,
    payerName: charge.customer_name,
    purpose: ourWord(PURPOSE_WORDS, charge.purpose, 'order'),
    amount: fromMinor(charge.amount),
    refunded:
      charge.amount_refunded === null
        ? undefined
        : fromMinor(charge.amount_refunded),
    method: ourWord(METHOD_WORDS, charge.method_type, 'card'),
    methodText: charge.method_details,
    risk: charge.risk_score,
    createdAt: fromSeconds(charge.created),
    settledAt:
      charge.available_on === null
        ? undefined
        : fromSeconds(charge.available_on),
  };
}

export function fromPayment(payment: PaymentDraft): ChargeInput {
  return {
    status: STATUS_WORDS[payment.status ?? 'pending'],
    order_ref: payment.orderId ?? null,
    customer_id: payment.payerId,
    purpose: PURPOSE_WORDS[payment.purpose],
    amount: toMinor(payment.amount),
    method_type: METHOD_WORDS[payment.method],
    method_details: payment.methodText,
  };
}
