import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import { InvoiceLoader } from '@marketplace/entities/invoice/data-access';

/** When and how your company pays. */
@Service()
export class PaymentTermsStore extends KindStore<Company, CompanyDraft> {
  protected readonly domain = 'organization/payment-terms';
  protected readonly loader = inject(CompanyLoader);
  protected readonly repository = inject(CompanyRepository);
  readonly invoices = moreOf(InvoiceLoader);
  readonly invoice = oneOf(InvoiceLoader);
}
