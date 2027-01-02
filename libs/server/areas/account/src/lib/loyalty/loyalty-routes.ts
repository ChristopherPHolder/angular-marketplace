import { randomInt } from 'node:crypto';
import { DateTime, Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import {
  LoyaltyAnswer,
  RewardVoucher,
  earnedPoints,
  ledgerOf,
  membershipOf,
} from '@marketplace/account/loyalty/util';
import { loyaltyProgramOf } from '@marketplace/core/configuration/util';
import { Order } from '@marketplace/entities/order/model';
import {
  Conflict,
  NotFound,
  answerOf,
  refusals,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  keptForEachMarket,
  inMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  FromVisitor,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';

/** Easy to read out: nothing that looks like something else. */
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

interface Taken extends RewardVoucher {
  readonly points: number;
}

const LoyaltyApi = HttpApi.make('loyalty').add(
  HttpApiGroup.make('loyalty')
    .add(
      HttpApiEndpoint.get('own', '/', {
        params: inMarket,
        success: answerOf<LoyaltyAnswer>(),
        error: refusals,
      }).annotate(Does, 'The loyalty points and rewards of the person'),
      HttpApiEndpoint.post('take', '/rewards/:id', {
        params: { ...inMarket, id: Schema.String },
        success: answerOf<LoyaltyAnswer>(),
        error: refusals,
      }).annotate(Does, 'Takes a reward for points, by the id of the reward'),
    )
    .annotateEndpoints(Access, whenSignedIn)
    .prefix(`${areaPath('account')}/loyalty`)
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  LoyaltyApi,
  'loyalty',
  Effect.fnUntraced(function* (all) {
    const takenIn = yield* keptForEachMarket<readonly Taken[]>(
      'account/loyalty-rewards',
    );

    const open = Effect.gen(function* () {
      const { user } = yield* signedIn;
      const market = yield* CurrentAreaMarket;
      const rules = loyaltyProgramOf(yield* market.configuration);
      const orders = (yield* market.data.all('order', {
        filters: { buyerId: user.id, status: 'delivered' },
      })) as unknown as readonly Order[];
      const now = yield* DateTime.nowAsDate;
      const { entries, lastYear } = earnedPoints(orders, rules, now);
      const taken = yield* takenIn(market);
      /** Never waits, so nobody takes something else in the meantime. */
      const answer = (): LoyaltyAnswer => {
        const vouchers = taken.get(user.id) ?? [];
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
      const take = (voucher: Taken) =>
        taken.set(user.id, [voucher, ...(taken.get(user.id) ?? [])]);
      return { now, answer, take };
    });

    return all
      .handle('own', () => Effect.map(open, ({ answer }) => answer()))
      .handle(
        'take',
        Effect.fnUntraced(function* ({ params }) {
          const { now, answer, take } = yield* open;
          const { rules, ledger } = answer();
          const reward = rules.rewards.find(({ id }) => id === params.id);
          if (!reward) return yield* new NotFound();
          if (ledger.balance < reward.points) {
            return yield* new Conflict({ message: 'That takes more points' });
          }
          take({
            rewardId: reward.id,
            name: reward.name,
            code: newCode(),
            at: now.toISOString(),
            points: reward.points,
          });
          return answer();
        }),
      );
  }),
);

/**
 * Points for what somebody bought, and what they take for them. They are
 * counted from the orders every time, so a returned order takes its points
 * along. What was taken is in memory, like everything the demo keeps.
 */
export const loyaltyRoutes = routesOf(LoyaltyApi).pipe(Layer.provide(handlers));

/** Worth something, so nobody may guess it: not from `Random`. */
const newCode = (): string =>
  Array.from({ length: 8 }, () => LETTERS[randomInt(LETTERS.length)])
    .join('')
    .replace(/(.{4})/, '$1-');
