import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Invoice, InvoiceDraft } from '@marketplace/entities/invoice/model';
import {
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import { LedgerStore } from '@marketplace/finance/ledger/data-access';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';

/** What the company owes. */
@Service()
export class PayablesStore extends KindStore<Invoice, InvoiceDraft> {
  protected readonly domain = 'finance/payables';
  protected readonly loader = inject(InvoiceLoader);
  protected readonly repository = inject(InvoiceRepository);
  protected override readonly moves = ['paid', 'cancelled'] as const;
  protected override readonly hears = ['bill.checked'];
  protected override readonly leavesTracesIn = [inject(LedgerStore)];
  readonly suppliers = moreOf(SupplierLoader);
  readonly supplier = oneOf(SupplierLoader);
}
