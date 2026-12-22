import { Pipe, PipeTransform } from '@angular/core';
import { Shipment, shipmentTitle } from '@marketplace/entities/shipment/model';

/** What it is called: `{{ shipment | shipmentTitle }}`. Nothing while there is none. */
@Pipe({ name: 'shipmentTitle' })
export class ShipmentTitlePipe implements PipeTransform {
  transform(shipment: Shipment | null | undefined): string {
    return shipment ? shipmentTitle(shipment) : '';
  }
}
