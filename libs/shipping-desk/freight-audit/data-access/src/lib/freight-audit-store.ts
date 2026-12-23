import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { CarrierLoader } from '@marketplace/entities/carrier/data-access';
import { Carrier } from '@marketplace/entities/carrier/model';
import { InvoiceLoader } from '@marketplace/entities/invoice/data-access';
import { Invoice } from '@marketplace/entities/invoice/model';

/** Finds what the freight audit of a page show. */
@Service()
export class FreightAuditStore {
  private readonly invoicesLoader = inject(InvoiceLoader);
  private readonly carriersLoader = inject(CarrierLoader);

  invoices(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Invoice> | undefined> {
    return this.invoicesLoader.list(request);
  }

  invoice(id: () => string | undefined): ResourceRef<Invoice | undefined> {
    return this.invoicesLoader.one(id);
  }

  carriers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Carrier> | undefined> {
    return this.carriersLoader.list(request);
  }

  carrier(id: () => string | undefined): ResourceRef<Carrier | undefined> {
    return this.carriersLoader.one(id);
  }
}
