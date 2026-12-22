import type { Money } from '@marketplace/toolkit/money';
import type { InvoiceKind, InvoiceStatus } from './invoice-options';

export interface InvoiceLine {
  readonly text: string;
  readonly quantity: number;
  readonly price: Money;
}

/** One invoice, whichever source it comes from. */
export interface Invoice {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: InvoiceStatus;
  readonly number: string;
  readonly orderId?: string;
  readonly orderName?: string;
  readonly issuer: string;
  readonly recipient: string;
  readonly kind: InvoiceKind;
  readonly lines: readonly InvoiceLine[];
  readonly net: Money;
  readonly tax: Money;
  readonly total: Money;
  /** From 0 to 100. */
  readonly taxRate: number;
  readonly issuedAt: string;
  readonly dueAt: string;
  readonly paidAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type InvoiceDraft = Omit<
  Invoice,
  | 'id'
  | 'number'
  | 'orderName'
  | 'net'
  | 'tax'
  | 'total'
  | 'issuedAt'
  | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: InvoiceStatus;
};
