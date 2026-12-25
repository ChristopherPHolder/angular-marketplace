import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Invoice, InvoiceDraft } from '@marketplace/entities/invoice/model';
import {
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import { PartnerLoader } from '@marketplace/entities/partner/data-access';

/** Debts handed to a collector. */
@Service()
export class CollectionsAgencyStore extends KindStore<Invoice, InvoiceDraft> {
  protected readonly domain = 'treasury/collections-agency';
  protected readonly loader = inject(InvoiceLoader);
  protected readonly repository = inject(InvoiceRepository);
  protected override readonly moves = ['paid', 'cancelled'] as const;
  readonly partners = moreOf(PartnerLoader);
  readonly partner = oneOf(PartnerLoader);
}
