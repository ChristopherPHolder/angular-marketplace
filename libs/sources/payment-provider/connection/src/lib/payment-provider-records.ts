import type { Charge, ChargeInput } from './charges';
import type { Transfer, TransferInput } from './transfers';
import type { ProviderInvoice, ProviderInvoiceInput } from './invoices';
import type { Dispute, DisputeInput } from './disputes';

/** What can be asked for, by its name in their addresses. */
export interface PaymentProviderRecords {
  readonly charges: Charge;
  readonly transfers: Transfer;
  readonly invoices: ProviderInvoice;
  readonly disputes: Dispute;
}
export type PaymentProviderResource = keyof PaymentProviderRecords;

/** What can be made and changed. */
export interface PaymentProviderInputs {
  readonly charges: ChargeInput;
  readonly transfers: TransferInput;
  readonly invoices: ProviderInvoiceInput;
  readonly disputes: DisputeInput;
}
