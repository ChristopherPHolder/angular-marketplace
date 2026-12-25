import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Invoice, InvoiceDraft } from '@marketplace/entities/invoice/model';
import {
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import { CarrierLoader } from '@marketplace/entities/carrier/data-access';

/** Checking what carriers bill. */
@Service()
export class FreightAuditStore extends KindStore<Invoice, InvoiceDraft> {
  protected readonly domain = 'shipping-desk/freight-audit';
  protected readonly loader = inject(InvoiceLoader);
  protected readonly repository = inject(InvoiceRepository);
  protected override readonly moves = ['open', 'paid', 'cancelled'] as const;
  readonly carriers = moreOf(CarrierLoader);
  readonly carrier = oneOf(CarrierLoader);
}
