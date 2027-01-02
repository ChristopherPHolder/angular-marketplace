import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import { Payment, PAYMENT_KIND } from '@marketplace/entities/payment/model';
import {
  FraudCase,
  FraudFile,
  FraudRules,
  PastPayment,
  readFraudRules,
} from '@marketplace/operations/fraud/util';
import {
  BodyLimit,
  Forbidden,
  Item,
  KB,
  NotFound,
  anyFields,
  answerOf,
  oneOf,
  refusals,
  sourceId,
  textUpTo,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  AreaMarket,
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  forEachMarket,
  inMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  FromVisitor,
  Visitor,
  onlyWith,
  signedIn,
} from '@marketplace/server/session';
import { makeFraudWatch } from './fraud-watch';

const DECIDE = 'operations.fraud.manage';
const mayLook = onlyWith(DECIDE, 'operations.fraud.view');
const mayDecide = onlyWith(DECIDE);

const aboutSomebody = { ...inMarket, userId: sourceId };
const file = answerOf<FraudFile>();
const rules = answerOf<FraudRules>();

const FraudApi = HttpApi.make('fraud').add(
  HttpApiGroup.make('fraud')
    .add(
      HttpApiEndpoint.get('cases', '/cases', {
        params: inMarket,
        success: answerOf<readonly FraudCase[]>(),
        error: refusals,
      })
        .annotate(Does, 'The accounts whose payments look wrong')
        .annotate(Access, mayLook),
      HttpApiEndpoint.get('file', '/cases/:userId', {
        params: aboutSomebody,
        success: file,
        error: refusals,
      })
        .annotate(Does, 'Everything about one such account')
        .annotate(Access, mayLook),
      HttpApiEndpoint.put('take', '/cases/:userId/taker', {
        params: aboutSomebody,
        success: file,
        error: refusals,
      })
        .annotate(
          Does,
          'Takes the case of an account, so nobody else works on it',
        )
        .annotate(Access, mayDecide),
      HttpApiEndpoint.delete('giveBack', '/cases/:userId/taker', {
        params: aboutSomebody,
        success: HttpApiSchema.NoContent,
        error: refusals,
      })
        .annotate(Does, 'Gives a case back to the others')
        .annotate(Access, mayDecide),
      HttpApiEndpoint.post('decide', '/cases/:userId/decisions', {
        params: aboutSomebody,
        payload: Schema.Struct({
          verdict: oneOf(['fine', 'watch', 'block']),
          reason: textUpTo(2000, 1),
        }),
        success: file,
        error: refusals,
      })
        .annotate(Does, 'Decides that an account is fine, watched or blocked')
        .annotate(Access, mayDecide),
      HttpApiEndpoint.get('rules', '/rules', {
        params: inMarket,
        success: rules,
        error: refusals,
      })
        .annotate(Does, 'The rules that find suspicious payments')
        .annotate(Access, mayLook),
      HttpApiEndpoint.put('changeRules', '/rules', {
        params: inMarket,
        payload: anyFields,
        success: rules,
        error: refusals,
      })
        .annotate(Does, 'Replaces the rules that find suspicious payments')
        .annotate(Access, mayDecide)
        .annotate(BodyLimit, 64 * KB),
      HttpApiEndpoint.get('past', '/past', {
        params: inMarket,
        success: answerOf<readonly PastPayment[]>(),
        error: refusals,
      })
        .annotate(Does, 'Past payments, to try rules on')
        .annotate(Access, mayDecide),
    )
    .prefix(`${areaPath('operations')}/fraud`)
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  FraudApi,
  'fraud',
  Effect.fnUntraced(function* (all) {
    const watchOf = yield* forEachMarket(makeFraudWatch);
    const watch = Effect.flatMap(CurrentAreaMarket, watchOf);
    const fileOf = Effect.fnUntraced(function* (userId: string) {
      const file = yield* (yield* watch).file(userId);
      return file ?? (yield* new NotFound());
    });

    return all
      .handle('cases', () => Effect.flatMap(watch, ({ cases }) => cases))
      .handle('file', ({ params }) => fileOf(params.userId))
      .handle(
        'take',
        Effect.fnUntraced(function* ({ params: { userId } }) {
          const { user } = yield* signedIn;
          yield* fileOf(userId);
          const { take } = yield* watch;
          yield* take(userId, { id: user.id, name: user.name });
          return yield* fileOf(userId);
        }),
      )
      .handle(
        'giveBack',
        Effect.fnUntraced(function* ({ params: { userId } }) {
          const { user } = yield* signedIn;
          const { takenBy, giveBack } = yield* watch;
          if ((yield* takenBy(userId))?.id !== user.id) {
            return yield* new Forbidden({
              message: 'Only who took it can give it back',
            });
          }
          yield* giveBack(userId);
        }),
      )
      .handle(
        'decide',
        Effect.fnUntraced(function* ({ params: { userId }, payload }) {
          const { verdict, reason } = payload;
          const visitor = yield* signedIn;
          const { data, audit } = yield* CurrentAreaMarket;
          const { settle } = yield* watch;
          const { name } = yield* fileOf(userId);
          if (visitor.user.id === userId) {
            return yield* new Forbidden({
              message: 'Somebody else has to decide about you',
            });
          }
          yield* Effect.gen(function* () {
            if (verdict === 'block') yield* block(data, userId, visitor);
            yield* settle(userId, payload, visitor.user);
            yield* audit.add(visitor, `${DID[verdict]}: ${reason}`, name);
          }).pipe(
            // Whoever closes their browser now must not leave some payments open.
            Effect.uninterruptible,
          );
          return yield* fileOf(userId);
        }),
      )
      .handle('rules', () => Effect.flatMap(watch, ({ rules }) => rules))
      .handle(
        'changeRules',
        Effect.fnUntraced(function* ({ payload }) {
          const { audit } = yield* CurrentAreaMarket;
          const { changeRules } = yield* watch;
          const rules = readFraudRules(payload);
          yield* changeRules(rules);
          const visitor = yield* signedIn;
          yield* audit.add(visitor, 'Changed the settings', 'Fraud rules');
          return rules;
        }),
      )
      .handle('past', () => Effect.flatMap(watch, ({ past }) => past));
  }),
);

/**
 * Accounts whose payments look wrong: `/cases`, `/rules`, and `/past`, to try
 * rules on. Everything about people is only for those who fight fraud.
 */
export const fraudRoutes = routesOf(FraudApi).pipe(Layer.provide(handlers));

const DID = {
  fine: 'Found nothing wrong',
  watch: 'Keeps an eye on them',
  block: 'Blocked for fraud',
} as const;

/** The account first, so nothing new comes in while the payments are stopped. */
const block = Effect.fn('blockForFraud')(function* (
  data: AreaMarket['data'],
  userId: string,
  by: Visitor,
) {
  yield* data.change('user', userId, { status: 'blocked' }, by);
  const payments = (yield* data.all('payment', {
    filters: { payerId: userId },
  })) as readonly (Item & Payment)[];
  const stoppable = payments.filter(
    (one) =>
      PAYMENT_KIND.isOpen(one) && PAYMENT_KIND.canBecome(one, 'cancelled'),
  );
  for (const { id } of stoppable) {
    yield* data.change('payment', id, { status: 'cancelled' }, by);
  }
});
