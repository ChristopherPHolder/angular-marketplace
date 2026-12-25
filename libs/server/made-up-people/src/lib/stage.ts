import { Duration, Effect, FiberMap, Random } from 'effect';
import { makeEntityWriter } from '@marketplace/server/entities';
import { type EntityChange } from '@marketplace/server/open-market';
import type { Body } from '@marketplace/server/http';
import { LiveHub } from '@marketplace/server/live';
import type { Item, OpenMarket } from '@marketplace/server/open-market';
import type { Visitor } from '@marketplace/server/session';

/** Nobody gets mail there, so nobody real has such an address. */
const MADE_UP_ADDRESS = '.invalid';

export interface StageOptions {
  /** Whoever tries the demo signs in as one of them. They only do what that person does. */
  readonly played: readonly string[];
}

/** What the made-up people need to do something: a clock, a die, and hands. */
export type Stage = Effect.Success<ReturnType<typeof makeStage>>;

/** Until the scope closes. Then nobody has any plans left. */
export const makeStage = Effect.fnUntraced(function* ({
  played,
}: StageOptions) {
  const hub = yield* LiveHub;
  const write = yield* makeEntityWriter;
  const scope = yield* Effect.scope;
  const plans = yield* FiberMap.make<string>();
  /** As whom they acted, to tell what they did from what a visitor did. */
  const own = new WeakSet<Visitor>();

  const as = (person: Item): Visitor => {
    const user = {
      id: person.id,
      name: String(person['name']),
      permissions: [],
    };
    const visitor: Visitor = { user };
    own.add(visitor);
    return visitor;
  };

  const pick = <T>(all: readonly T[]): Effect.Effect<T | undefined> =>
    Effect.map(
      Random.next,
      (chance) =>
        all[Math.min(all.length - 1, Math.floor(chance * all.length))],
    );

  return {
    hub,
    pick,
    between: (low: number, high: number) =>
      Effect.map(Random.next, (chance) => low + (high - low) * chance),
    /** A second plan under the same name takes the place of the first one. */
    later: (
      name: string,
      seconds: number,
      act: Effect.Effect<unknown, unknown>,
    ): Effect.Effect<void> =>
      Effect.sleep(Duration.seconds(seconds)).pipe(
        // It isn't a plan any more, so what they do now can make the next one.
        Effect.andThen(Effect.forkIn(logged(name, act), scope)),
        (plan) => FiberMap.run(plans, name, plan),
        Effect.asVoid,
      ),
    isPlanned: (name: string) => FiberMap.has(plans, name),
    /** Somebody else of the market, whom nobody can sign in as. */
    somebody: (market: OpenMarket, except: readonly unknown[] = []) =>
      Effect.flatMap(market.data.all('user'), (people) =>
        pick(
          people.filter(
            (one) =>
              isMadeUp(one) &&
              !played.includes(one.id) &&
              !except.includes(one.id),
          ),
        ),
      ),
    /** The person, unless they are here themselves or are real. */
    standInFor: Effect.fnUntraced(function* (
      market: OpenMarket,
      personId: unknown,
    ) {
      if (typeof personId !== 'string') return undefined;
      if (yield* hub.countFor(personId)) return undefined;
      const [person] = yield* market.data.find('user', [personId]);
      return person && isMadeUp(person) ? person : undefined;
    }),
    didIt: ({ visitor }: EntityChange) => own.has(visitor),
    create: (market: OpenMarket, kind: string, draft: Body, by: Item) =>
      write.create({ market, kind, visitor: as(by) }, draft),
    change: (
      market: OpenMarket,
      kind: string,
      before: Item,
      changes: Body,
      by: Item,
    ) => write.change({ market, kind, visitor: as(by) }, before, changes),
  };
});

/** Nobody waits for them, so what goes wrong is only in the log. */
export const logged = <E, R>(
  what: string,
  act: Effect.Effect<unknown, E, R>,
): Effect.Effect<void, never, R> =>
  act.pipe(
    Effect.asVoid,
    Effect.catchCause((cause) =>
      Effect.logError(`Made-up people: ${what}`, cause),
    ),
  );

const isMadeUp = (person: Item) =>
  String(person['email'] ?? '').endsWith(MADE_UP_ADDRESS);
