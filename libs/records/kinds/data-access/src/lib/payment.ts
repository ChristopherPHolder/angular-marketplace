import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import {
  PAYMENT_METHOD_OPTIONS,
  PAYMENT_PURPOSE_OPTIONS,
  PAYMENT_STATUSES,
  Payment,
  paymentTitle,
} from '@marketplace/entities/payment/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load payments, and what is worth knowing about each. */
export const paymentData = recordData<Payment>({
  loader: PaymentLoader,
  repository: PaymentRepository,
  label: 'Payment',
  failed: 'We couldn’t load the payments',
  titleOf: paymentTitle,
  sort: '-createdAt',
  statuses: PAYMENT_STATUSES,
  choices: {
    status: PAYMENT_STATUSES,
    purpose: PAYMENT_PURPOSE_OPTIONS,
    method: PAYMENT_METHOD_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'amount', label: 'Amount', kind: 'money' },
    { name: 'purpose', label: 'For', kind: 'choice' },
  ],
});
