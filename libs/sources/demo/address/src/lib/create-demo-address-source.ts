import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { AddressSource } from '@marketplace/entities/address/contract';
import {
  Address,
  AddressDraft,
  addressTitle,
  selectAddresses,
} from '@marketplace/entities/address/model';

import { AddressRecord, makeAddresses } from './make-addresses';

/** Addresses that live in memory. What people change stays until the server stops. */
export function createDemoAddressSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): AddressSource {
  const demo = connection.market(market);

  const settle = (item: AddressRecord): Address => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.table<Address>('address', addressTitle, (start, chance) =>
    makeAddresses(start, chance).map(settle),
  );

  return demoSource<Address, AddressDraft, AddressRecord>({
    label: 'address',
    table,
    select: selectAddresses,
    begin: (draft, id) => ({ ...draft, id }),
    settle,
  });
}
