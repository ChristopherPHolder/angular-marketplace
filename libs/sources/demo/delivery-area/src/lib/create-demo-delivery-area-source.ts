import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { DeliveryAreaSource } from '@marketplace/entities/delivery-area/contract';
import {
  DeliveryArea,
  DeliveryAreaDraft,
  canDeliveryAreaBecome,
  deliveryAreaTitle,
  selectDeliveryAreas,
  deliveryAreaProblem,
} from '@marketplace/entities/delivery-area/model';

import { makeDeliveryAreas } from './make-delivery-areas';

/** Delivery areas that live in memory. What people change stays until the server stops. */
export function createDemoDeliveryAreaSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DeliveryAreaSource {
  const demo = connection.market(market);

  const settle = (item: DeliveryArea): DeliveryArea => item;
  const table = demo.table<DeliveryArea>(
    'delivery-area',
    deliveryAreaTitle,
    (start, chance) => makeDeliveryAreas(start, chance).map(settle),
  );

  return demoSource<DeliveryArea, DeliveryAreaDraft, DeliveryArea>({
    label: 'delivery area',
    table,
    select: selectDeliveryAreas,
    begin: (draft, id) => ({ status: 'active', ...draft, id }),
    settle,

    canBecome: canDeliveryAreaBecome,
    problem: (after) => deliveryAreaProblem(after),
  });
}
