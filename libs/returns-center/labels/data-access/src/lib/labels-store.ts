import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { CarrierLoader } from '@marketplace/entities/carrier/data-access';
import { Carrier } from '@marketplace/entities/carrier/model';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';
import { Shipment } from '@marketplace/entities/shipment/model';

/** Finds what the labels of a page show. */
@Service()
export class LabelsStore {
  private readonly shipmentsLoader = inject(ShipmentLoader);
  private readonly carriersLoader = inject(CarrierLoader);

  shipments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Shipment> | undefined> {
    return this.shipmentsLoader.list(request);
  }

  shipment(id: () => string | undefined): ResourceRef<Shipment | undefined> {
    return this.shipmentsLoader.one(id);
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
