import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import {
  Exercise,
  ExerciseSummary,
  PlayExercise,
  solvedIn,
} from '@marketplace/learning/exercises/util';
import {
  BodyLimit,
  Does,
  KB,
  NotForAgents,
  answerOf,
  day,
  ownAddress,
  refusals,
  routesOf,
  textUpTo,
} from '@marketplace/server/http';
import {
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  forEachMarket,
  inMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  FromVisitor,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';
import { KeptExercise, makeExerciseBook } from './exercise-book';
import { asDraft, exerciseDraft, playResult } from './exercise-schema';

const ofOne = { ...inMarket, id: textUpTo(100, 1) };
const byKey = { ...inMarket, key: textUpTo(100, 1) };
const exercise = answerOf<Exercise>();

const ExercisesApi = HttpApi.make('learning').add(
  HttpApiGroup.make('exercises')
    .add(
      HttpApiEndpoint.get('list', '/exercises', {
        params: inMarket,
        query: {
          from: Schema.optionalKey(day),
          until: Schema.optionalKey(day),
        },
        success: answerOf<{ readonly items: readonly ExerciseSummary[] }>(),
        error: refusals,
      }).annotate(
        Does,
        'The exercises for children that the person has here, by the day they are for, and how often each was played',
      ),
      HttpApiEndpoint.get('one', '/exercises/:id', {
        params: ofOne,
        success: exercise,
        error: refusals,
      }).annotate(
        Does,
        'One exercise with its tasks, and how each task went every time it was played. Look at this before making the next ones',
      ),
      HttpApiEndpoint.post('make', '/exercises', {
        params: inMarket,
        payload: exerciseDraft,
        success: exercise.pipe(HttpApiSchema.status(201)),
        error: refusals,
      }).annotate(
        Does,
        'Makes an exercise for a child: questions and small games for one day. Answers with `page`, the link to play it. Only who has the link sees it, so give it to the person. Don’t write the name of a child, or anything else about them, into it',
      ),
      HttpApiEndpoint.put('change', '/exercises/:id', {
        params: ofOne,
        payload: exerciseDraft,
        success: exercise,
        error: refusals,
      }).annotate(
        Does,
        'Changes an exercise: send all of it. The link stays. With other tasks, the results so far go away',
      ),
      HttpApiEndpoint.delete('remove', '/exercises/:id', {
        params: ofOne,
        success: HttpApiSchema.NoContent,
        error: refusals,
      }).annotate(
        Does,
        'Takes an exercise away for good, with its results. Its link stops working',
      ),
    )
    .annotateEndpoints(Access, whenSignedIn)
    .add(
      HttpApiEndpoint.get('play', '/play/:key', {
        params: byKey,
        success: answerOf<PlayExercise>(),
        error: refusals,
      }).annotate(
        NotForAgents,
        'For whoever plays. `exercises.one` has it all',
      ),
      HttpApiEndpoint.post('finish', '/play/:key/results', {
        params: byKey,
        payload: playResult,
        success: HttpApiSchema.NoContent,
        error: refusals,
      }).annotate(NotForAgents, 'Only who played knows how it went'),
    )
    .annotateEndpoints(BodyLimit, 200 * KB)
    .prefix(areaPath('learning'))
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  ExercisesApi,
  'exercises',
  Effect.fnUntraced(function* (all) {
    const bookIn = yield* forEachMarket(makeExerciseBook);
    const book = Effect.flatMap(CurrentAreaMarket, bookIn);
    const ownerId = Effect.map(signedIn, ({ user }) => user.id);

    const pageOf = Effect.fnUntraced(function* (key: string) {
      const { name } = yield* CurrentAreaMarket;
      return `${yield* ownAddress}/${name}/learning/exercises/play/${key}`;
    });
    const shown = Effect.fnUntraced(function* ({ key, ...rest }: KeptExercise) {
      return { ...rest, page: yield* pageOf(key) };
    });
    const summary = Effect.fnUntraced(function* (kept: KeptExercise) {
      const { id, title, day, emoji, minutes, tasks, results, key } = kept;
      const [last] = results;
      return {
        id,
        title,
        day,
        emoji,
        minutes,
        page: yield* pageOf(key),
        tasks: tasks.length,
        played: results.length,
        solved: last && solvedIn(last),
      };
    });

    return all
      .handle(
        'list',
        Effect.fnUntraced(function* ({ query: { from = '', until = '~' } }) {
          const own = yield* (yield* book).all(yield* ownerId);
          const wanted = own
            .filter(({ day }) => day >= from && day <= until)
            .sort((one, other) => one.day.localeCompare(other.day));
          return { items: yield* Effect.forEach(wanted, summary) };
        }),
      )
      .handle(
        'one',
        Effect.fnUntraced(function* ({ params }) {
          return yield* shown(
            yield* (yield* book).one(yield* ownerId, params.id),
          );
        }),
      )
      .handle(
        'make',
        Effect.fnUntraced(function* ({ payload }) {
          return yield* shown(
            yield* (yield* book).make(yield* ownerId, asDraft(payload)),
          );
        }),
      )
      .handle(
        'change',
        Effect.fnUntraced(function* ({ params, payload }) {
          return yield* shown(
            yield* (yield* book).change(
              yield* ownerId,
              params.id,
              asDraft(payload),
            ),
          );
        }),
      )
      .handle(
        'remove',
        Effect.fnUntraced(function* ({ params }) {
          yield* (yield* book).remove(yield* ownerId, params.id);
        }),
      )
      .handle(
        'play',
        Effect.fnUntraced(function* ({ params }) {
          return yield* (yield* book).play(params.key);
        }),
      )
      .handle(
        'finish',
        Effect.fnUntraced(function* ({ params, payload }) {
          yield* (yield* book).finish(params.key, payload);
        }),
      );
  }),
);

export const exerciseRoutes = routesOf(ExercisesApi).pipe(
  Layer.provide(handlers),
);
