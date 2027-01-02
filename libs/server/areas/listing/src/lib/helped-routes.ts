import { Effect, Layer, Schema, Semaphore } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import {
  HelpedAnswer,
  HelpedCount,
  HelpedKind,
  helpedKey,
} from '@marketplace/listing/parts/util';
import {
  Forbidden,
  Item,
  NotFound,
  answerOf,
  refusals,
  sourceId,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  forEachMarket,
  inMarket,
  keptForEachMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  FromVisitor,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';

/** Who wrote it, and when others can read it. */
const HELPERS: Readonly<
  Record<
    HelpedKind,
    { readonly status: string; readonly writers: readonly string[] }
  >
> = {
  review: { status: 'published', writers: ['authorId'] },
  question: { status: 'answered', writers: ['askedById', 'answeredById'] },
};

const HelpedApi = HttpApi.make('helped').add(
  HttpApiGroup.make('helped')
    .add(
      HttpApiEndpoint.get('mine', '/', {
        params: inMarket,
        success: answerOf<HelpedAnswer>(),
        error: refusals,
      }).annotate(
        Does,
        'Which reviews and answers helped the person, and how many others',
      ),
      HttpApiEndpoint.put('say', '/:kind/:id', {
        params: {
          ...inMarket,
          kind: Schema.Literals(['review', 'question']),
          id: sourceId,
        },
        payload: Schema.Struct({ helped: Schema.Boolean }),
        success: answerOf<HelpedCount>(),
        error: refusals,
      }).annotate(
        Does,
        'Says that a review or an answer helped, or takes that back',
      ),
    )
    .prefix(`${areaPath('listing')}/helped`)
    .annotate(Access, whenSignedIn)
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  HelpedApi,
  'helped',
  Effect.fnUntraced(function* (all) {
    /** By person, so that everybody counts once. */
    const helpedIn =
      yield* keptForEachMarket<readonly string[]>('listing/helped');
    // Two people at once must not count from the same number.
    const turnIn = yield* forEachMarket(() => Semaphore.make(1));

    return all
      .handle(
        'mine',
        Effect.fnUntraced(function* () {
          const { user } = yield* signedIn;
          const kept = yield* helpedIn(yield* CurrentAreaMarket);
          return { ids: kept.get(user.id) ?? [] };
        }),
      )
      .handle(
        'say',
        Effect.fnUntraced(function* ({
          params: { kind, id },
          payload: { helped },
        }) {
          const { user } = yield* signedIn;
          const market = yield* CurrentAreaMarket;
          const kept = yield* helpedIn(market);
          const turn = yield* turnIn(market);
          const count = Effect.gen(function* () {
            const ids = kept.get(user.id) ?? [];
            const key = helpedKey(kind, id);
            const found = yield* market.data.findOne(kind, id);
            const before = helpfulOf(found);
            if (ids.includes(key) === helped) return { ids, helpful: before };
            const { status, writers } = HELPERS[kind];
            if (found['status'] !== status) return yield* new NotFound();
            if (writers.some((name) => found[name] === user.id)) {
              return yield* new Forbidden({ message: 'You wrote this one' });
            }
            const helpful = Math.max(0, before + (helped ? 1 : -1));
            yield* market.data
              .change(kind, id, { helpful }, {})
              .pipe(Effect.orDie);
            const next = helped
              ? [...ids, key]
              : ids.filter((one) => one !== key);
            kept.set(user.id, next);
            return { ids: next, helpful };
          });
          return yield* turn.withPermit(Effect.uninterruptible(count));
        }),
      );
  }),
);

const helpfulOf = (item: Item): number => Number(item['helpful'] ?? 0);

/** Which reviews and answers helped somebody, and how many each of them. */
export const helpedRoutes = routesOf(HelpedApi).pipe(Layer.provide(handlers));
