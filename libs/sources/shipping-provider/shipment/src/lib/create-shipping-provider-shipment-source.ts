import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { ShipmentSource } from '@marketplace/entities/shipment/contract';
import {
  canShipmentBecome,
  selectShipments,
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
): ShipmentSource {
  const account = connection.account(market);
  return {
    cannot: ['remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectShipments(
        (await account.all('consignments')).map(toShipment),
        request,
      ),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('consignments', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toShipment);
    },
    create: async (draft) =>
      toShipment(await account.create('consignments', fromShipment(draft))),
    async change(id, changes) {
      const theirs = await account.one('consignments', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no delivery ${id}`);
      const before = toShipment(theirs);
      if (changes.status && !canShipmentBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This delivery is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toShipment(
        await account.change(
          'consignments',
          theirs.id,
          fromShipment({ ...before, ...changes }),
        ),
      );
    },
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} deliveries in the shipping provider from here`,
  );
}
