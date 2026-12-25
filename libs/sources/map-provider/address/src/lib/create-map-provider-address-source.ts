import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Address,
  ADDRESS_KIND,
  AddressDraft,
} from '@marketplace/entities/address/model';
import {
  MapProviderConnection,
  toOwnId,
} from '@marketplace/sources/map-provider/connection';
import { fromAddress, toAddress } from './to-address';

/** Addresses from the map provider. */
export function createMapProviderAddressSource(
  market: MarketConfiguration,
  connection: MapProviderConnection,
): DataSource<Address, AddressDraft> {
  return providerSource({
    kind: ADDRESS_KIND,
    account: connection.account(market),
    resource: 'places',
    toOwnId,
    toOurs: toAddress,
    toTheirs: fromAddress,
  });
}
