import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Carrier,
  CARRIER_KIND,
  CarrierDraft,
  carrierProblem,
} from '@marketplace/entities/carrier/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { CarrierRecord, makeCarriers } from './make-carriers';

/** Carriers that live in memory. What people change stays until the server stops. */
export function createDemoCarrierSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Carrier, CarrierDraft> {
  const demo = connection.market(market);

  const settle = (item: CarrierRecord): Carrier => ({
    ...item,
    addressName: item.addressId
      ? demo.nameOf('address', item.addressId)
      : undefined,
  });
  const table = demo.tableOf(CARRIER_KIND, makeCarriers, settle);

  return demoSource<Carrier, CarrierDraft, CarrierRecord>({
    kind: CARRIER_KIND,
    table,
    begin: (draft, id) => ({ status: 'setup', onTime: 0, ...draft, id }),
    settle,
    problem: (after) => carrierProblem(after),
  });
}
