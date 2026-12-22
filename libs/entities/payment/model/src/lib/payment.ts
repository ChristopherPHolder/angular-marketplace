import type { Money } from '@marketplace/toolkit/money';
import type {
  PaymentMethod,
  PaymentPurpose,
  PaymentStatus,
} from './payment-options';

/** One payment, whichever source it comes from. */
export interface Payment {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: PaymentStatus;
  readonly reference: string;
  readonly orderId?: string;
  readonly orderName?: string;
  readonly payerId: string;
  readonly payerName: string;
  readonly purpose: PaymentPurpose;
  readonly amount: Money;
  readonly refunded?: Money;
  readonly method: PaymentMethod;
  readonly methodText: string;
  /** From 0 to 100. */
  readonly risk: number;
  readonly createdAt: string;
  readonly settledAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type PaymentDraft = Omit<
  Payment,
  | 'id'
  | 'reference'
  | 'orderName'
  | 'payerName'
  | 'refunded'
  | 'risk'
  | 'createdAt'
  | 'settledAt'
  | 'status'
> & {
  /** Without it, a new one starts as `pending`. */
  readonly status?: PaymentStatus;
};
