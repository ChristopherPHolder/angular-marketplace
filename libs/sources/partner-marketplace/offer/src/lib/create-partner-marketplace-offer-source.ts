import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { OfferSource } from '@marketplace/entities/offer/contract';
import {
  canOfferBecome,
  selectOffers,
} from '@marketplace/entities/offer/model';
import {
  PartnerMarketplaceConnection,
  toOwnId,
} from '@marketplace/sources/partner-marketplace/connection';
import { fromOffer, toOffer } from './to-offer';

/** Offers from the partner marketplace. */
export function createPartnerMarketplaceOfferSource(
  market: MarketConfiguration,
  connection: PartnerMarketplaceConnection,
): OfferSource {
  const account = connection.account(market);
  return {
    cannot: ['remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectOffers((await account.all('bids')).map(toOffer), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('bids', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toOffer);
    },
    create: async (draft) =>
      toOffer(await account.create('bids', fromOffer(draft))),
    async change(id, changes) {
      const theirs = await account.one('bids', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no offer ${id}`);
      const before = toOffer(theirs);
      if (changes.status && !canOfferBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This offer is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toOffer(
        await account.change(
          'bids',
          theirs.id,
          fromOffer({ ...before, ...changes }),
        ),
      );
    },
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} offers in the partner marketplace from here`,
  );
}
