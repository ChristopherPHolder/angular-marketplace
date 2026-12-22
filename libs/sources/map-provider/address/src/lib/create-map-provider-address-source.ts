import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { AddressSource } from '@marketplace/entities/address/contract';
import { selectAddresses } from '@marketplace/entities/address/model';
import {
  MapProviderConnection,
  toOwnId,
} from '@marketplace/sources/map-provider/connection';
import { fromAddress, toAddress } from './to-address';

/** Addresses from the map provider. */
export function createMapProviderAddressSource(
  market: MarketConfiguration,
  connection: MapProviderConnection,
): AddressSource {
  const account = connection.account(market);
  return {
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectAddresses((await account.all('places')).map(toAddress), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('places', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toAddress);
    },
    create: async (draft) =>
      toAddress(await account.create('places', fromAddress(draft))),
    async change(id, changes) {
      const theirs = await account.one('places', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no address ${id}`);
      const before = toAddress(theirs);

      return toAddress(
        await account.change(
          'places',
          theirs.id,
          fromAddress({ ...before, ...changes }),
        ),
      );
    },
    remove: (id) => account.remove('places', toOwnId(id)),
  };
}
