import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import {
  LEAVING_REASONS,
  OWN_RECORDS,
  OwnRecords,
  isTheirs,
} from '@marketplace/account/privacy/util';
import {
  Conflict,
  NotFound,
  item,
  maybe,
  oneOf,
  refusals,
  textUpTo,
  Does,
  NotForAgents,
  routesOf,
} from '@marketplace/server/http';
import {
  CurrentAreaMarket,
  InAreaMarket,
  MarketItem,
  areaPath,
  inMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  FromVisitor,
  confirmed,
  signedIn,
  whenConfirmed,
  whenSignedIn,
} from '@marketplace/server/session';
import { Closings } from './closings';
import { KINDS_TO_FINISH, isUnfinished } from './open-records';

const counts = Schema.Array(
  Schema.Struct({ kind: Schema.String, count: Schema.Int }),
);
const closingState = Schema.Struct({
  open: counts,
  closing: maybe(
    Schema.Struct({ askedAt: Schema.String, closesAt: Schema.String }),
  ),
});

const PrivacyApi = HttpApi.make('privacy').add(
  HttpApiGroup.make('privacy')
    .add(
      HttpApiEndpoint.get('counts', '/records', {
        params: inMarket,
        success: counts,
        error: refusals,
      }).annotate(
        Does,
        'How many records of each kind the market keeps about the person',
      ),
      HttpApiEndpoint.get('records', '/records/:kind', {
        params: { ...inMarket, kind: Schema.String },
        success: Schema.Array(item),
        error: refusals,
      }).annotate(
        Does,
        'Every record of one kind about the person. `privacy.counts` has the kinds',
      ),
      HttpApiEndpoint.get('closing', '/closing', {
        params: inMarket,
        success: closingState,
        error: refusals,
      }).annotate(
        Does,
        'Whether the account of the person is being closed, and when',
      ),
      HttpApiEndpoint.delete('stay', '/closing', {
        params: inMarket,
        success: HttpApiSchema.NoContent,
        error: refusals,
      }).annotate(Does, 'Keeps an account open that was about to be closed'),
    )
    .annotateEndpoints(Access, whenSignedIn)
    .add(
      HttpApiEndpoint.post('close', '/closing', {
        params: inMarket,
        payload: Schema.Struct({
          reason: Schema.optionalKey(
            oneOf(LEAVING_REASONS.map(({ value }) => value)),
          ),
          text: Schema.optionalKey(textUpTo(1000)),
        }),
        success: closingState,
        error: refusals,
      })
        .annotate(NotForAgents, 'Nobody but the person closes their account')
        .annotate(Access, whenConfirmed),
    )
    .prefix(`${areaPath('account')}/privacy`)
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  PrivacyApi,
  'privacy',
  Effect.fnUntraced(function* (all) {
    const closings = yield* Closings;

    const openNow = Effect.map(
      countAll(
        OWN_RECORDS.filter(({ kind }) => KINDS_TO_FINISH.includes(kind)),
        isUnfinished,
      ),
      (unfinished) => unfinished.filter(({ count }) => count > 0),
    );

    return all
      .handle('counts', () => countAll(OWN_RECORDS))
      .handle(
        'records',
        Effect.fnUntraced(function* ({ params }) {
          const records = OWN_RECORDS.find(({ kind }) => kind === params.kind);
          if (!records) return yield* new NotFound();
          return yield* recordsOf(records);
        }),
      )
      .handle(
        'closing',
        Effect.fnUntraced(function* () {
          const { user } = yield* signedIn;
          const market = yield* CurrentAreaMarket;
          return {
            open: yield* openNow,
            closing: yield* closings.of(market, user.id),
          };
        }),
      )
      .handle(
        'close',
        Effect.fnUntraced(function* ({ payload }) {
          const { session, user } = yield* confirmed;
          if (session.person.isShared) {
            return yield* new Conflict({
              message: 'Several people share this account',
            });
          }
          const open = yield* openNow;
          if (open.length) {
            return yield* new Conflict({ message: 'Something is still open' });
          }
          const market = yield* CurrentAreaMarket;
          const closing = yield* closings.ask(market, user.id, payload);
          return { open, closing };
        }),
      )
      .handle(
        'stay',
        Effect.fnUntraced(function* () {
          const { user } = yield* signedIn;
          yield* closings.takeBack(yield* CurrentAreaMarket, user.id);
        }),
      );
  }),
);

/** Everything about oneself, to take away or to leave behind. */
export const privacyRoutes = routesOf(PrivacyApi).pipe(Layer.provide(handlers));

/** Only what belongs to whoever asks. */
const recordsOf = Effect.fnUntraced(function* (records: OwnRecords) {
  const { user } = yield* signedIn;
  const { data } = yield* CurrentAreaMarket;
  const all = yield* data.all(records.kind);
  return all.filter((one) => isTheirs(records, one, user.id));
});

const countAll = (
  kinds: readonly OwnRecords[],
  counts: (kind: string, one: MarketItem) => boolean = () => true,
) =>
  Effect.forEach(
    kinds,
    (records) =>
      Effect.map(recordsOf(records), (all) => ({
        kind: records.kind,
        count: all.filter((one) => counts(records.kind, one)).length,
      })),
    { concurrency: 'unbounded' },
  );
