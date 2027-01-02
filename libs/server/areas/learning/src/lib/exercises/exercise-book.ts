import { randomBytes } from 'node:crypto';
import { DateTime, Effect } from 'effect';
import type {
  ExerciseDraft,
  PlayExercise,
  PlayResult,
  PlayedResult,
} from '@marketplace/learning/exercises/util';
import { Conflict, NotFound } from '@marketplace/server/http';
import { KeptData, OF_ONE } from '@marketplace/server/storage';
import { randomId } from '@marketplace/toolkit/ids';

/** As many as one person keeps, and as many results as say something about one. */
const MOST = 500;
const MOST_RESULTS = 20;

export interface KeptExercise extends ExerciseDraft {
  readonly id: string;
  /** The secret in the link. Whoever has it may play. */
  readonly key: string;
  readonly madeAt: string;
  readonly results: readonly PlayedResult[];
}

interface Place {
  readonly ownerId: string;
  readonly id: string;
}

const gone = () =>
  new NotFound({ message: 'This exercise isn’t there any more' });

/**
 * The exercises of a market. Each person has their own, and nobody else gets to
 * see that there are any, apart from who has the link to one.
 */
export const makeExerciseBook = ({ name }: { readonly name: string }) =>
  Effect.map(KeptData, (kept) => {
    const of = (ownerId: string) =>
      kept.records<KeptExercise>(`${OF_ONE}${name}/exercises/${ownerId}`);
    /** One list for each key: there are as many as there are exercises. */
    const placeOf = (key: string) =>
      kept.records<Place>(`${OF_ONE}${name}/exercise-link/${key}`);

    const one = Effect.fnUntraced(function* (ownerId: string, id: string) {
      return of(ownerId).get(id) ?? (yield* gone());
    });
    const behind = Effect.fnUntraced(function* (key: string) {
      const place = placeOf(key).get('at');
      if (!place) return yield* gone();
      return { ...place, exercise: yield* one(place.ownerId, place.id) };
    });

    return {
      all: (ownerId: string) =>
        Effect.sync(() =>
          of(ownerId)
            .entries()
            .map(([, found]) => found),
        ),
      one,
      make: Effect.fnUntraced(function* (
        ownerId: string,
        draft: ExerciseDraft,
      ) {
        const own = of(ownerId);
        if (own.entries().length >= MOST) {
          return yield* new Conflict({
            message: `Nobody keeps more than ${MOST} exercises. Remove old ones first`,
          });
        }
        const made: KeptExercise = {
          ...draft,
          id: randomId(),
          key: randomBytes(16).toString('base64url'),
          madeAt: DateTime.formatIso(yield* DateTime.now),
          results: [],
        };
        own.set(made.id, made);
        placeOf(made.key).set('at', { ownerId, id: made.id });
        return made;
      }),
      change: Effect.fnUntraced(function* (
        ownerId: string,
        id: string,
        draft: ExerciseDraft,
      ) {
        const { key, madeAt, tasks, results } = yield* one(ownerId, id);
        // Results are about the tasks as they were.
        const isSame = JSON.stringify(tasks) === JSON.stringify(draft.tasks);
        const changed: KeptExercise = {
          ...draft,
          id,
          key,
          madeAt,
          results: isSame ? results : [],
        };
        of(ownerId).set(id, changed);
        return changed;
      }),
      remove: Effect.fnUntraced(function* (ownerId: string, id: string) {
        const { key } = yield* one(ownerId, id);
        of(ownerId).delete(id);
        placeOf(key).delete('at');
      }),
      play: Effect.fnUntraced(function* (key: string) {
        const { exercise } = yield* behind(key);
        const { title, about, emoji, picture, language, minutes, tasks } =
          exercise;
        const shown: PlayExercise = {
          title,
          about,
          emoji,
          picture,
          language,
          minutes,
          tasks,
        };
        return shown;
      }),
      finish: Effect.fnUntraced(function* (key: string, result: PlayResult) {
        const { ownerId, exercise } = yield* behind(key);
        if (result.tasks.length !== exercise.tasks.length) {
          return yield* new Conflict({
            message: 'The exercise has changed. Start again',
          });
        }
        const at = DateTime.formatIso(yield* DateTime.now);
        of(ownerId).set(exercise.id, {
          ...exercise,
          results: [{ ...result, at }, ...exercise.results].slice(
            0,
            MOST_RESULTS,
          ),
        });
      }),
    };
  });
