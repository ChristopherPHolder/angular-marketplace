import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Invoice, InvoiceDraft } from '@marketplace/entities/invoice/model';
import {
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** What sellers pay to list. */
@Service()
export class ListingFeesStore extends KindStore<Invoice, InvoiceDraft> {
  protected readonly domain = 'commissions/listing-fees';
  protected readonly loader = inject(InvoiceLoader);
  protected readonly repository = inject(InvoiceRepository);
  protected override readonly moves = ['paid', 'cancelled'] as const;
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
