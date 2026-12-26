import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Shipment,
  SHIPMENT_KIND,
  ShipmentDraft,
} from '@marketplace/entities/shipment/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { ShipmentRecord, makeShipments } from './make-shipments';

/** Deliveries that live in memory. What people change stays until the server stops. */
export function createDemoShipmentSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Shipment, ShipmentDraft> {
  const demo = connection.market(market);

  const settle = (item: ShipmentRecord, now: string): Shipment => ({
    ...item,
    orderName: demo.nameOf('order', item.orderId),
    fromAddressName: demo.nameOf('address', item.fromAddressId),
    toAddressName: demo.nameOf('address', item.toAddressId),
    sentAt: item.sentAt ?? (item.status === 'sent' ? now : undefined),
  });
  const table = demo.tableOf(SHIPMENT_KIND, makeShipments, settle);

  return demoSource<Shipment, ShipmentDraft, ShipmentRecord>({
    kind: SHIPMENT_KIND,
    table,
    begin: (draft, id) => ({ status: 'preparing', ...draft, id }),
    settle,
  });
}
