import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ShipmentSource } from '@marketplace/entities/shipment/contract';
import {
  Shipment,
  ShipmentDraft,
  canShipmentBecome,
  shipmentTitle,
  selectShipments,
} from '@marketplace/entities/shipment/model';

import { ShipmentRecord, makeShipments } from './make-shipments';

/** Deliveries that live in memory. What people change stays until the server stops. */
export function createDemoShipmentSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ShipmentSource {
  const demo = connection.market(market);

  const settle = (item: ShipmentRecord): Shipment => ({
    ...item,
    orderName: demo.nameOf('order', item.orderId),
    fromAddressName: demo.nameOf('address', item.fromAddressId),
    toAddressName: demo.nameOf('address', item.toAddressId),
    sentAt: item.sentAt ?? (item.status === 'sent' ? demo.at(0) : undefined),
  });
  const table = demo.table<Shipment>(
    'shipment',
    shipmentTitle,
    (start, chance) => makeShipments(start, chance).map(settle),
  );

  return demoSource<Shipment, ShipmentDraft, ShipmentRecord>({
    label: 'delivery',
    table,
    select: selectShipments,
    begin: (draft, id) => ({ status: 'preparing', ...draft, id }),
    settle,

    canBecome: canShipmentBecome,
  });
}
