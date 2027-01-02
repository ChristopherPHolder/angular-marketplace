import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import {
  BodyLimit,
  NotPossible,
  clientAddress,
  refusals,
  textUpTo,
  NotForAgents,
  routesOf,
} from '@marketplace/server/http';
import {
  Access,
  FromVisitor,
  Sessions,
  confirmed,
  whenConfirmed,
} from '@marketplace/server/session';
import { Authentication } from './authentication';
import { FrontDoor, confirmedFromNow, noMatch } from './front-door';
import {
  SMALL,
  admitted,
  code,
  email,
  newPassword,
  sentCode,
} from './session-schemas';

const AccountsApi = HttpApi.make('accounts').add(
  HttpApiGroup.make('accounts')
    .add(
      HttpApiEndpoint.post('register', '/accounts', {
        payload: Schema.Struct({
          name: textUpTo(100, 1).check(Schema.isPattern(/\S/)),
          email,
          password: newPassword,
        }),
        success: sentCode,
        error: refusals,
      }).annotate(NotForAgents, 'Signing in is up to the person'),
      HttpApiEndpoint.post('sendCode', '/codes', {
        payload: Schema.Struct({ email }),
        success: sentCode,
        error: refusals,
      }).annotate(NotForAgents, 'Signing in is up to the person'),
      HttpApiEndpoint.post('redeemCode', '/codes/redemption', {
        payload: Schema.Struct({ email, code }),
        success: admitted,
        error: refusals,
      }).annotate(NotForAgents, 'Signing in is up to the person'),
      HttpApiEndpoint.put('changePassword', '/password', {
        payload: Schema.Struct({ password: newPassword }),
        success: HttpApiSchema.NoContent,
        error: refusals,
      })
        .annotate(NotForAgents, 'Nobody but the person knows their password')
        .annotate(Access, whenConfirmed),
    )
    .annotateEndpoints(BodyLimit, SMALL)
    .prefix('/api/session')
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  AccountsApi,
  'accounts',
  Effect.fnUntraced(function* (all) {
    const door = yield* FrontDoor;
    const sessions = yield* Sessions;
    const authentication = yield* Authentication;

    const accountsOf = Effect.fnUntraced(function* (
      market: string | undefined,
    ) {
      const { accounts } = yield* authentication.sourceOf(market);
      if (!accounts) {
        return yield* new NotPossible({
          message: 'Accounts are opened elsewhere',
        });
      }
      return accounts;
    });

    /** Every code is an e-mail to somebody who may not have asked for it. */
    const countCode = Effect.fnUntraced(function* (address: string) {
      const mailbox = `mail:${address}`;
      const client = yield* clientAddress;
      yield* door.guesses.check(mailbox);
      yield* door.perAddress.check(client);
      yield* door.guesses.count(mailbox);
      yield* door.perAddress.count(client);
    });

    return all
      .handle(
        'register',
        Effect.fnUntraced(function* ({ payload }) {
          const address = normal(payload.email);
          yield* countCode(address);
          const accounts = yield* accountsOf(
            (yield* authentication.market)?.name,
          );
          yield* accounts.register({
            name: payload.name.trim(),
            email: address,
            password: payload.password,
          });
          return { code: yield* accounts.sendCode(address) };
        }),
      )
      .handle(
        'sendCode',
        Effect.fnUntraced(function* ({ payload }) {
          const address = normal(payload.email);
          yield* countCode(address);
          const accounts = yield* accountsOf(
            (yield* authentication.market)?.name,
          );
          return { code: yield* accounts.sendCode(address) };
        }),
      )
      .handle(
        'redeemCode',
        Effect.fnUntraced(function* ({ payload }) {
          const address = normal(payload.email);
          const guess = `mail-code:${address}`;
          yield* door.guesses.check(guess);
          const market = (yield* authentication.market)?.name;
          const accounts = yield* accountsOf(market);
          const person = yield* accounts.redeemCode(
            address,
            payload.code.replaceAll(/\s/g, ''),
          );
          yield* door.guard(guess, Effect.succeed(person !== undefined));
          if (!person) return yield* noMatch();
          // Who reads their mail may also choose a new password.
          return yield* door.admit(person, market, {
            confirmedUntil: yield* confirmedFromNow,
          });
        }),
      )
      .handle(
        'changePassword',
        Effect.fnUntraced(function* ({ payload }) {
          const { session } = yield* confirmed;
          const { person, signedInAt } = session;
          const accounts = yield* accountsOf(signedInAt);
          yield* accounts.changePassword(person.id, payload.password);
          // Whoever knew the old one is out.
          for (const { id } of yield* sessions.ofTheSamePerson(session)) {
            if (id !== session.id) yield* sessions.close(id);
          }
        }),
      );
  }),
);

/**
 * Opening an account and getting back into one. None of the answers says
 * whether an address has an account here.
 */
export const accountRoutes = routesOf(AccountsApi).pipe(
  Layer.provide(handlers),
);

const normal = (address: string) => address.trim().toLowerCase();
