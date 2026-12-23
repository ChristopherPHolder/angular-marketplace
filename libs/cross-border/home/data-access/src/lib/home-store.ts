import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { MarketLoader } from '@marketplace/entities/market/data-access';
import { Market } from '@marketplace/entities/market/model';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';
import { Shipment } from '@marketplace/entities/shipment/model';

/** Finds what the home of a page show. */
@Service()
export class HomeStore {
  private readonly marketsLoader = inject(MarketLoader);
  private readonly shipmentsLoader = inject(ShipmentLoader);

  markets(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Market> | undefined> {
    return this.marketsLoader.list(request);
  }

  tradingPlace(id: () => string | undefined): ResourceRef<Market | undefined> {
    return this.marketsLoader.one(id);
  }

  shipments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Shipment> | undefined> {
    return this.shipmentsLoader.list(request);
  }

  shipment(id: () => string | undefined): ResourceRef<Shipment | undefined> {
    return this.shipmentsLoader.one(id);
  }
}
