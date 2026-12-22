import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { ClaimSource } from '@marketplace/entities/claim/contract';
import {
  canClaimBecome,
  selectClaims,
} from '@marketplace/entities/claim/model';
import {
  PaymentProviderConnection,
  toOwnId,
} from '@marketplace/sources/payment-provider/connection';
import { fromClaim, toClaim } from './to-claim';

/** Claims from the payment provider. */
export function createPaymentProviderClaimSource(
  market: MarketConfiguration,
  connection: PaymentProviderConnection,
): ClaimSource {
  const account = connection.account(market);
  return {
    cannot: ['create', 'remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectClaims((await account.all('disputes')).map(toClaim), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('disputes', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toClaim);
    },
    create: () => refuse('make'),
    async change(id, changes) {
      const theirs = await account.one('disputes', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no claim ${id}`);
      const before = toClaim(theirs);
      if (changes.status && !canClaimBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This claim is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toClaim(
        await account.change(
          'disputes',
          theirs.id,
          fromClaim({ ...before, ...changes }),
        ),
      );
    },
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} claims in the payment provider from here`,
  );
}
