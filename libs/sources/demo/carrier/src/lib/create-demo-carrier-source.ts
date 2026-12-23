import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { CarrierSource } from '@marketplace/entities/carrier/contract';
import {
  Carrier,
  CarrierDraft,
  canCarrierBecome,
  carrierTitle,
  selectCarriers,
  carrierProblem,
} from '@marketplace/entities/carrier/model';

import { CarrierRecord, makeCarriers } from './make-carriers';

/** Carriers that live in memory. What people change stays until the server stops. */
export function createDemoCarrierSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): CarrierSource {
  const demo = connection.market(market);

  const settle = (item: CarrierRecord): Carrier => ({
    ...item,
    addressName: item.addressId
      ? demo.nameOf('address', item.addressId)
      : undefined,
  });
  const table = demo.table<Carrier>('carrier', carrierTitle, (start, chance) =>
    makeCarriers(start, chance).map(settle),
  );

  return demoSource<Carrier, CarrierDraft, CarrierRecord>({
    label: 'carrier',
    table,
    select: selectCarriers,
    begin: (draft, id) => ({ status: 'setup', onTime: 0, ...draft, id }),
    settle,

    canBecome: canCarrierBecome,
    problem: (after) => carrierProblem(after),
  });
}
