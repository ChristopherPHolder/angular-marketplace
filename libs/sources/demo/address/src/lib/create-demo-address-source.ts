import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Address,
  ADDRESS_KIND,
  AddressDraft,
} from '@marketplace/entities/address/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { AddressRecord, makeAddresses } from './make-addresses';

/** Addresses that live in memory. What people change stays until the server stops. */
export function createDemoAddressSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Address, AddressDraft> {
  const demo = connection.market(market);

  const settle = (item: AddressRecord): Address => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.tableOf(ADDRESS_KIND, makeAddresses, settle);

  return demoSource<Address, AddressDraft, AddressRecord>({
    kind: ADDRESS_KIND,
    table,
    begin: (draft, id) => ({ ...draft, id }),
    settle,
  });
}
