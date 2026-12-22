import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { CategorySource } from '@marketplace/entities/category/contract';
import { selectCategories } from '@marketplace/entities/category/model';
import {
  PartnerMarketplaceConnection,
  toOwnId,
} from '@marketplace/sources/partner-marketplace/connection';
import { toCategory } from './to-category';

/** Categories from the partner marketplace. */
export function createPartnerMarketplaceCategorySource(
  market: MarketConfiguration,
  connection: PartnerMarketplaceConnection,
): CategorySource {
  const account = connection.account(market);
  return {
    cannot: ['create', 'change', 'remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectCategories(
        (await account.all('departments')).map(toCategory),
        request,
      ),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('departments', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toCategory);
    },
    create: () => refuse('make'),
    change: () => refuse('change'),
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} categories in the partner marketplace from here`,
  );
}
