import { ourWord } from '@marketplace/core/sources/util';
import {
  ProviderInvoice,
  ProviderInvoiceInput,
  fromOwnId,
  fromMinor,
  toMinor,
  fromSeconds,
  toSeconds,
} from '@marketplace/sources/payment-provider/connection';
import type {
  Invoice,
  InvoiceDraft,
} from '@marketplace/entities/invoice/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Invoice['status'], string>> = {
  draft: 'draft',
  open: 'open',
  overdue: 'past_due',
  paid: 'paid',
  cancelled: 'void',
};
const KIND_WORDS: Readonly<Record<Invoice['kind'], string>> = {
  purchase: 'purchase',
  fees: 'fees',
  subscription: 'subscription',
  'credit-note': 'credit_note',
};

/** What was bought, on paper. As an invoice of ours. */
export function toInvoice(providerInvoice: ProviderInvoice): Invoice {
  return {
    id: fromOwnId(providerInvoice.id),
    status: ourWord(STATUS_WORDS, providerInvoice.status, 'draft'),
    number: providerInvoice.number,
    orderId: providerInvoice.order_ref ?? undefined,
    orderName: providerInvoice.order_number ?? undefined,
    issuer: providerInvoice.issued_by,
    recipient: providerInvoice.billed_to,
    kind: ourWord(KIND_WORDS, providerInvoice.type, 'purchase'),
    lines: providerInvoice.lines.map((one) => ({
      text: one.description,
      quantity: one.quantity,
      price: fromMinor(one.unit_amount),
    })),
    net: fromMinor(providerInvoice.subtotal),
    tax: fromMinor(providerInvoice.tax),
    total: fromMinor(providerInvoice.total),
    taxRate: providerInvoice.tax_percent,
    issuedAt: fromSeconds(providerInvoice.created),
    dueAt: fromSeconds(providerInvoice.due_date),
    paidAt:
      providerInvoice.paid_at === null
        ? undefined
        : fromSeconds(providerInvoice.paid_at),
  };
}

export function fromInvoice(invoice: InvoiceDraft): ProviderInvoiceInput {
  return {
    status: STATUS_WORDS[invoice.status ?? 'draft'],
    order_ref: invoice.orderId ?? null,
    issued_by: invoice.issuer,
    billed_to: invoice.recipient,
    type: KIND_WORDS[invoice.kind],
    lines: invoice.lines.map((one) => ({
      description: one.text,
      quantity: one.quantity,
      unit_amount: toMinor(one.price),
    })),
    tax_percent: invoice.taxRate,
    due_date: toSeconds(invoice.dueAt),
    paid_at: invoice.paidAt === undefined ? null : toSeconds(invoice.paidAt),
  };
}
