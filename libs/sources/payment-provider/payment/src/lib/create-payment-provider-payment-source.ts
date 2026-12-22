import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { PaymentSource } from '@marketplace/entities/payment/contract';
import {
  canPaymentBecome,
  selectPayments,
} from '@marketplace/entities/payment/model';
import {
  PaymentProviderConnection,
  toOwnId,
} from '@marketplace/sources/payment-provider/connection';
import { fromPayment, toPayment } from './to-payment';

/** Payments from the payment provider. */
export function createPaymentProviderPaymentSource(
  market: MarketConfiguration,
  connection: PaymentProviderConnection,
): PaymentSource {
  const account = connection.account(market);
  return {
    cannot: ['remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectPayments((await account.all('charges')).map(toPayment), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('charges', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toPayment);
    },
    create: async (draft) =>
      toPayment(await account.create('charges', fromPayment(draft))),
    async change(id, changes) {
      const theirs = await account.one('charges', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no payment ${id}`);
      const before = toPayment(theirs);
      if (changes.status && !canPaymentBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This payment is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toPayment(
        await account.change(
          'charges',
          theirs.id,
          fromPayment({ ...before, ...changes }),
        ),
      );
    },
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} payments in the payment provider from here`,
  );
}
