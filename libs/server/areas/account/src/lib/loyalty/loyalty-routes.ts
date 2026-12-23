import { randomInt } from 'node:crypto';
import { FastifyRequest } from 'fastify';
import {
  LoyaltyAnswer,
  RewardVoucher,
  earnedPoints,
  ledgerOf,
  membershipOf,
} from '@marketplace/account/loyalty/util';
import { loyaltyProgramOf } from '@marketplace/core/configuration/util';
import { Order } from '@marketplace/entities/order/model';
import { HttpError, anyObject } from '@marketplace/server/http';
import { AreaMarket, AreaPlugin } from '@marketplace/server/plugins';
import { requireSignedIn, signedInOnly } from '@marketplace/server/session';

/** Easy to read out: nothing that looks like something else. */
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

interface Taken extends RewardVoucher {
  readonly points: number;
}

/**
 * Points for what somebody bought, and what they take for them. They are
 * counted from the orders every time, so a returned order takes its points
 * along. What was taken is in memory, like everything the demo keeps.
 */
export const loyaltyRoutes: AreaPlugin = async (app, { marketOf }) => {
  const taken = new Map<AreaMarket, Map<string, readonly Taken[]>>();
  const takenBy = (market: AreaMarket, personId: string) =>
    taken.get(market)?.get(personId) ?? [];

  const answerFor = async (request: FastifyRequest): Promise<LoyaltyAnswer> => {
    const { user } = requireSignedIn(request.visitor);
    const market = marketOf(request);
    const rules = loyaltyProgramOf(market.configuration);
    const now = new Date();
    const orders = (await market.data.all('order', {
      filters: { buyerId: user.id, status: 'delivered' },
    })) as unknown as readonly Order[];
    const { entries, lastYear } = earnedPoints(orders, rules, now);
    const vouchers = takenBy(market, user.id);
    return {
      rules,
      membership: membershipOf(lastYear, rules),
      ledger: ledgerOf(
        [
          ...entries,
          ...vouchers.map(({ code, at, points, name }) => ({
            id: code,
            at,
            points: -points,
            what: name,
            kind: 'reward' as const,
          })),
        ],
        rules.validMonths,
        now,
      ),
      vouchers: vouchers.map(({ rewardId, name, code, at }) => ({
        rewardId,
        name,
        code,
        at,
      })),
    };
  };

  app.get(
    '/',
    { onRequest: signedInOnly, schema: { response: { 200: anyObject } } },
    answerFor,
  );

  app.post<{ Params: { id: string } }>(
    '/rewards/:id',
    { onRequest: signedInOnly, schema: { response: { 200: anyObject } } },
    async (request) => {
      const { user } = requireSignedIn(request.visitor);
      const market = marketOf(request);
      const { rules, ledger } = await answerFor(request);
      const reward = rules.rewards.find(({ id }) => id === request.params.id);
      if (!reward) throw new HttpError(404, "This doesn't exist");
      if (ledger.balance < reward.points) {
        throw new HttpError(409, 'That takes more points');
      }
      const all = taken.get(market) ?? new Map<string, readonly Taken[]>();
      taken.set(
        market,
        all.set(user.id, [
          {
            rewardId: reward.id,
            name: reward.name,
            code: newCode(),
            at: new Date().toISOString(),
            points: reward.points,
          },
          ...takenBy(market, user.id),
        ]),
      );
      return answerFor(request);
    },
  );
};

const newCode = (): string =>
  Array.from({ length: 8 }, () => LETTERS[randomInt(LETTERS.length)])
    .join('')
    .replace(/(.{4})/, '$1-');
