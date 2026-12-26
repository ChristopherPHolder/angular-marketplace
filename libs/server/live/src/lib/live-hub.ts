import { randomUUID } from 'node:crypto';
import { Cause, Context, Effect, Layer, Queue, Scope } from 'effect';
import {
  NOTIFICATION_TOPIC,
  NewNotification,
} from '@marketplace/core/notifications/util';
import { Sessions } from '@marketplace/server/session';

const CONNECTIONS_PER_PERSON = 8;
/** A whole office can share one address. */
const VISITORS_PER_ADDRESS = 60;
/** What waits for a slow browser. Whoever is that far behind misses the oldest. */
const MOST_WAITING = 1000;

/** Who is on a connection. Without a person it is a visitor, who only hears what is public. */
export interface Listener {
  readonly personId?: string;
  readonly sessionId?: string;
  /** Where they are looking around. */
  readonly market?: string;
  /** Where a visitor's connection comes from. */
  readonly address?: string;
}

export interface LiveMessage {
  readonly topic: string;
  readonly message: unknown;
}

type Waiting = Queue.Queue<LiveMessage, Cause.Done>;

/** Everybody who is looking at the app right now, and what they should hear. */
export class LiveHub extends Context.Service<
  LiveHub,
  {
    /**
     * What somebody hears, until their session or the scope is over. Nothing,
     * when they have too many connections already.
     */
    readonly listen: (
      listener: Listener,
    ) => Effect.Effect<
      Queue.Dequeue<LiveMessage, Cause.Done> | undefined,
      never,
      Scope.Scope
    >;
    /** @param market only those where they would hear what happens in this one */
    readonly countFor: (
      personId: string,
      market?: string,
    ) => Effect.Effect<number>;
    /** Those who are signed in and looking at this market right now. */
    readonly peopleIn: (market: string) => Effect.Effect<readonly string[]>;
    readonly isAnybodyIn: (market: string) => Effect.Effect<boolean>;
    /** For everybody who looks at this market. Never for what only some may know. */
    readonly tellMarket: (
      market: string,
      topic: string,
      message: unknown,
    ) => Effect.Effect<void>;
    /** Not where they look at another market, which knows nothing of this one. */
    readonly send: (
      personId: string,
      market: string,
      topic: string,
      message: unknown,
    ) => Effect.Effect<void>;
    readonly notify: (
      personId: string,
      market: string,
      notification: NewNotification,
    ) => Effect.Effect<void>;
    readonly closeAll: Effect.Effect<void>;
  }
>()('marketplace/server/live/LiveHub') {
  static readonly layer = Layer.effect(
    LiveHub,
    Effect.gen(function* () {
      const sessions = yield* Sessions;
      const listeners = new Map<Waiting, Listener>();

      const those = (which: (listener: Listener) => boolean) =>
        [...listeners].filter(([, one]) => which(one));
      const inMarket = (market: string) =>
        those((one) => one.market === market);
      /** A page outside of any market, such as the studio, hears about all of them. */
      const of = (personId: string, market?: string) =>
        those(
          (one) =>
            one.personId === personId &&
            (!market || !one.market || one.market === market),
        );

      const isTooMany = ({ personId, address }: Listener) =>
        personId
          ? of(personId).length >= CONNECTIONS_PER_PERSON
          : those((one) => one.address === address).length >=
            VISITORS_PER_ADDRESS;

      const tell = (
        some: readonly (readonly [Waiting, Listener])[],
        said: LiveMessage,
      ) => {
        for (const [waiting] of some) Queue.offerUnsafe(waiting, said);
      };
      const close = (some: readonly (readonly [Waiting, Listener])[]) => {
        for (const [waiting] of some) Queue.endUnsafe(waiting);
      };
      const closeAll = Effect.sync(() => close([...listeners]));

      const send = (
        personId: string,
        market: string,
        topic: string,
        message: unknown,
      ) => Effect.sync(() => tell(of(personId, market), { topic, message }));

      yield* sessions.whenClosed((id) =>
        Effect.sync(() => close(those(({ sessionId }) => sessionId === id))),
      );
      yield* Effect.addFinalizer(() => closeAll);

      return LiveHub.of({
        listen: (listener) =>
          Effect.acquireRelease(
            Effect.map(
              Queue.sliding<LiveMessage, Cause.Done>(MOST_WAITING),
              (waiting) => {
                if (isTooMany(listener)) return undefined;
                listeners.set(waiting, listener);
                return waiting;
              },
            ),
            (waiting) =>
              Effect.sync(() => {
                if (!waiting) return;
                listeners.delete(waiting);
                Queue.shutdownUnsafe(waiting);
              }),
          ),
        countFor: (personId, market) =>
          Effect.sync(() => of(personId, market).length),
        peopleIn: (market) =>
          Effect.sync(() => {
            const ids = inMarket(market).flatMap(
              ([, { personId }]) => personId ?? [],
            );
            return [...new Set(ids)];
          }),
        isAnybodyIn: (market) => Effect.sync(() => inMarket(market).length > 0),
        tellMarket: (market, topic, message) =>
          Effect.sync(() => tell(inMarket(market), { topic, message })),
        send,
        notify: (personId, market, notification) =>
          Effect.suspend(() =>
            send(personId, market, NOTIFICATION_TOPIC, {
              ...notification,
              id: randomUUID(),
            }),
          ),
        closeAll,
      });
    }),
  );
}

/**
 * A server that stops waits for what it still answers, and these connections
 * never end by themselves. Build this on top of the server, so that it is the
 * first to stop: `connectionsEndFirst.pipe(Layer.provideMerge(server))`.
 */
export const connectionsEndFirst = Layer.effectDiscard(
  Effect.flatMap(LiveHub, ({ closeAll }) =>
    Effect.addFinalizer(() => closeAll),
  ),
);
