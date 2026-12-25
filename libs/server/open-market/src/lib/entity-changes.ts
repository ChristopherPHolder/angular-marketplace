import { Context, Effect, Layer, PubSub, Scope } from 'effect';
import { Body, Item, Refusal } from '@marketplace/server/http';
import { Visitor } from '@marketplace/server/session';
import { OpenMarket } from './open-market';

/** Something was made or changed, for whoever wants to tell people about it. */
export interface EntityChange {
  readonly market: OpenMarket;
  readonly kind: string;
  readonly item: Item;
  readonly before?: Item;
  readonly visitor: Visitor;
}

/** One change leads to another. More in a row than this go round in circles. */
export const MOST_IN_A_ROW = 10;

/** How many changes led to what is happening right now. */
const ChangesInARow = Context.Reference<number>(
  'marketplace/server/open-market/ChangesInARow',
  { defaultValue: () => 0 },
);

export type HearChange<E = unknown, R = never> = (
  change: EntityChange,
) => Effect.Effect<unknown, E, R>;

export interface ListenOptions {
  /**
   * `at-once`: before whoever made the change gets an answer, for what they
   * would miss at once. `one-by-one`: later, and never two at the same time.
   */
  readonly when?: 'at-once' | 'later' | 'one-by-one';
}

/** Who hears about changes after they are stored. None of them can break one. */
export class EntityChanges extends Context.Service<
  EntityChanges,
  {
    readonly announce: (change: EntityChange) => Effect.Effect<void>;
    /** Until the scope closes. */
    readonly listen: (
      hear: HearChange,
      options?: ListenOptions,
    ) => Effect.Effect<void, never, Scope.Scope>;
  }
>()('marketplace/server/open-market/EntityChanges') {
  static readonly layer = Layer.effect(
    EntityChanges,
    Effect.gen(function* () {
      const changes = yield* Effect.acquireRelease(
        PubSub.unbounded<{
          readonly change: EntityChange;
          readonly because: Context.Context<never>;
        }>(),
        PubSub.shutdown,
      );
      const atOnce = new Set<HearChange>();

      /**
       * @param because what whoever changed it knew, such as how many changes or
       * workflows led to it: a listener that changes something goes on counting
       */
      const tell = (
        hear: HearChange,
        change: EntityChange,
        because: Context.Context<never>,
      ) =>
        Effect.suspend(() => hear(change)).pipe(
          Effect.catchCause((cause) =>
            Effect.logError('Hearing a change', cause),
          ),
          Effect.annotateLogs({
            market: change.market.name,
            kind: change.kind,
          }),
          Effect.provideContext(because),
        );

      return EntityChanges.of({
        announce: Effect.fn('EntityChanges.announce')(function* (change) {
          const before = yield* Effect.context();
          const inARow = Context.get(before, ChangesInARow) + 1;
          if (inARow > MOST_IN_A_ROW) {
            return yield* Effect.logError(
              `Changes in a circle: ${change.kind}`,
            );
          }
          const because = Context.add(before, ChangesInARow, inARow);
          for (const hear of atOnce) yield* tell(hear, change, because);
          yield* PubSub.publish(changes, { change, because });
        }),
        listen: Effect.fnUntraced(function* (hear, { when = 'later' } = {}) {
          if (when === 'at-once') {
            yield* Effect.acquireRelease(
              Effect.sync(() => atOnce.add(hear)),
              () => Effect.sync(() => atOnce.delete(hear)),
            );
            return;
          }
          const subscription = yield* PubSub.subscribe(changes);
          yield* PubSub.take(subscription).pipe(
            Effect.flatMap(({ change, because }) => {
              const heard = tell(hear, change, because);
              return when === 'later' ? Effect.forkChild(heard) : heard;
            }),
            Effect.forever,
            Effect.forkScoped,
          );
        }),
      });
    }),
  );
}

/** Listens for as long as the server runs. */
export const onEntityChanges = <E, R>(
  hear: HearChange<E, R>,
  options?: ListenOptions,
): Layer.Layer<never, never, EntityChanges | Exclude<R, Scope.Scope>> =>
  Layer.effectDiscard(
    Effect.gen(function* () {
      const changes = yield* EntityChanges;
      const context = yield* Effect.context<R>();
      yield* changes.listen(
        (change) => Effect.provideContext(hear(change), context),
        options,
      );
    }),
  );

/** What somebody wants to do on a page. Nothing of it is stored yet. */
export interface ChangeWish {
  readonly market: OpenMarket;
  readonly kind: string;
  /** Nothing, when it is new. */
  readonly before?: Item;
  /** Nothing, when it goes away. */
  readonly changes?: Body;
  readonly visitor: Visitor;
}

/** Fails to refuse. Answers what is stored instead, or nothing to leave it as it is. */
export type CheckChange = (
  wish: ChangeWish,
) => Effect.Effect<Body | undefined | void, Refusal>;

/**
 * What the rules of a kind can't say, because it depends on the market or on
 * what else is in the same thing. Asked after them, so never instead of them.
 */
export class ChangeChecks extends Context.Service<
  ChangeChecks,
  {
    readonly add: (kind: string, check: CheckChange) => Effect.Effect<void>;
    /** @returns what to store */
    readonly ask: (wish: ChangeWish) => Effect.Effect<Body, Refusal>;
  }
>()('marketplace/server/open-market/ChangeChecks') {
  static readonly layer = Layer.sync(ChangeChecks, () => {
    const checks = new Map<string, readonly CheckChange[]>();
    return ChangeChecks.of({
      add: (kind, check) =>
        Effect.sync(() => {
          checks.set(kind, [...(checks.get(kind) ?? []), check]);
        }),
      ask: (wish) =>
        Effect.reduce(
          checks.get(wish.kind) ?? [],
          () => wish.changes ?? {},
          (changes, check) =>
            check({ ...wish, changes: wish.changes && changes }).pipe(
              Effect.map((instead) => instead ?? changes),
            ),
        ),
    });
  });
}
