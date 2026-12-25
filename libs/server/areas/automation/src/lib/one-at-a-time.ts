import { Effect, RcMap, Scope, Semaphore } from 'effect';

export type OneAtATime = <A, E, R>(
  key: string,
  work: Effect.Effect<A, E, R>,
) => Effect.Effect<A, E, R>;

/** Everything about one thing happens one after the other, and different things at the same time. */
export const makeOneAtATime = Effect.map(
  RcMap.make({ lookup: (_key: string) => Semaphore.make(1) }),
  (turns): OneAtATime =>
    (key, work) =>
      Effect.scopedWith((scope) =>
        RcMap.get(turns, key).pipe(
          Effect.provideService(Scope.Scope, scope),
          // What has begun is brought to an end, also when whoever asked for
          // it closes their browser in the meantime.
          Effect.flatMap((turn) =>
            turn.withPermit(Effect.uninterruptible(work)),
          ),
        ),
      ),
);
