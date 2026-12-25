import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  DELIVERY_AREA_KIND,
  DeliveryArea,
  DeliveryAreaDraft,
  deliveryAreaProblem,
} from '@marketplace/entities/delivery-area/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { makeDeliveryAreas } from './make-delivery-areas';

/** Delivery areas that live in memory. What people change stays until the server stops. */
export function createDemoDeliveryAreaSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<DeliveryArea, DeliveryAreaDraft> {
  const demo = connection.market(market);

  const settle = (item: DeliveryArea): DeliveryArea => item;
  const table = demo.tableOf(DELIVERY_AREA_KIND, makeDeliveryAreas, settle);

  return demoSource<DeliveryArea, DeliveryAreaDraft, DeliveryArea>({
    kind: DELIVERY_AREA_KIND,
    table,
    begin: (draft, id) => ({ status: 'active', ...draft, id }),
    settle,
    problem: (after) => deliveryAreaProblem(after),
  });
}
