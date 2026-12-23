import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { NotificationLoader } from '@marketplace/entities/notification/data-access';
import { Notification } from '@marketplace/entities/notification/model';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';
import { Shipment } from '@marketplace/entities/shipment/model';

/** Finds what the tracking of a page show. */
@Service()
export class TrackingStore {
  private readonly shipmentsLoader = inject(ShipmentLoader);
  private readonly notificationsLoader = inject(NotificationLoader);

  shipments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Shipment> | undefined> {
    return this.shipmentsLoader.list(request);
  }

  shipment(id: () => string | undefined): ResourceRef<Shipment | undefined> {
    return this.shipmentsLoader.one(id);
  }

  notifications(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Notification> | undefined> {
    return this.notificationsLoader.list(request);
  }

  notification(
    id: () => string | undefined,
  ): ResourceRef<Notification | undefined> {
    return this.notificationsLoader.one(id);
  }
}
