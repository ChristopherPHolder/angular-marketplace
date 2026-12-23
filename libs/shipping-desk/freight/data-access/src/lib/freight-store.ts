import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { QuoteLoader } from '@marketplace/entities/quote/data-access';
import { Quote } from '@marketplace/entities/quote/model';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';
import { Shipment } from '@marketplace/entities/shipment/model';

/** Finds what the freight of a page show. */
@Service()
export class FreightStore {
  private readonly shipmentsLoader = inject(ShipmentLoader);
  private readonly quotesLoader = inject(QuoteLoader);

  shipments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Shipment> | undefined> {
    return this.shipmentsLoader.list(request);
  }

  shipment(id: () => string | undefined): ResourceRef<Shipment | undefined> {
    return this.shipmentsLoader.one(id);
  }

  quotes(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Quote> | undefined> {
    return this.quotesLoader.list(request);
  }

  quote(id: () => string | undefined): ResourceRef<Quote | undefined> {
    return this.quotesLoader.one(id);
  }
}
