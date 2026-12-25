import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Shipment,
  SHIPMENT_KIND,
  ShipmentDraft,
} from '@marketplace/entities/shipment/model';
import {
  ShippingProviderConnection,
  toOwnId,
} from '@marketplace/sources/shipping-provider/connection';
import { fromShipment, toShipment } from './to-shipment';

/** Deliveries from the shipping provider. A label that was printed stays printed. */
export function createShippingProviderShipmentSource(
  market: MarketConfiguration,
  connection: ShippingProviderConnection,
): DataSource<Shipment, ShipmentDraft> {
  return providerSource({
    kind: SHIPMENT_KIND,
    account: connection.account(market),
    resource: 'consignments',
    toOwnId,
    toOurs: toShipment,
    toTheirs: fromShipment,
    cannot: ['remove'],
  });
}
