import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { DocumentLoader } from '@marketplace/entities/document/data-access';
import { Document } from '@marketplace/entities/document/model';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';
import { Shipment } from '@marketplace/entities/shipment/model';

/** Finds what the customs papers of a page show. */
@Service()
export class CustomsPapersStore {
  private readonly documentsLoader = inject(DocumentLoader);
  private readonly shipmentsLoader = inject(ShipmentLoader);

  documents(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Document> | undefined> {
    return this.documentsLoader.list(request);
  }

  document(id: () => string | undefined): ResourceRef<Document | undefined> {
    return this.documentsLoader.one(id);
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
