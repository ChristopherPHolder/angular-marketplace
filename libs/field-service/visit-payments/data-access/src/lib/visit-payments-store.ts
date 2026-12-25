import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Invoice, InvoiceDraft } from '@marketplace/entities/invoice/model';
import {
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import { PaymentLoader } from '@marketplace/entities/payment/data-access';

/** Getting paid for visits. */
@Service()
export class VisitPaymentsStore extends KindStore<Invoice, InvoiceDraft> {
  protected readonly domain = 'field-service/visit-payments';
  protected readonly loader = inject(InvoiceLoader);
  protected readonly repository = inject(InvoiceRepository);
  protected override readonly moves = ['paid', 'cancelled', 'open'] as const;
  readonly payments = moreOf(PaymentLoader);
  readonly payment = oneOf(PaymentLoader);
}
