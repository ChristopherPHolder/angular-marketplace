import { Effect, Layer, Schedule, Schema, Stream } from 'effect';
import { HttpServerResponse } from 'effect/http';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import {
  StaysUp,
  clientAddress,
  refusals,
  textUpTo,
  NotForAgents,
  routesOf,
} from '@marketplace/server/http';
import { CurrentVisitor, FromVisitor } from '@marketplace/server/session';
import { LiveHub, LiveMessage } from './live-hub';

/** Proxies end a connection on which nothing happens. */
const HEARTBEAT = '25 seconds';

const LiveApi = HttpApi.make('live').add(
  HttpApiGroup.make('live')
    .add(
      HttpApiEndpoint.get('events', '/events', {
        query: { market: Schema.optionalKey(textUpTo(100)) },
        success: HttpApiSchema.NoContent,
        error: refusals,
      }).annotate(NotForAgents, 'A connection that stays open, for the app'),
    )
    .prefix('/api')
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  LiveApi,
  'live',
  Effect.fnUntraced(function* (all) {
    const hub = yield* LiveHub;
    // Nobody can stay connected to a server that is gone after its answer.
    const canListen = yield* StaysUp;
    return all.handle(
      'events',
      Effect.fnUntraced(function* ({ query: { market } }) {
        const { session, user } = yield* CurrentVisitor;
        const address = yield* clientAddress;
        // Until the answer is over, also when the browser just goes away.
        const heard =
          canListen && (user || market)
            ? yield* hub.listen({
                personId: user?.id,
                sessionId: session?.id,
                market,
                address: user ? undefined : address,
              })
            : undefined;
        // 204 tells a browser not to try again, unlike an error.
        if (!heard) return HttpServerResponse.empty({ status: 204 });
        const said = Stream.fromQueue(heard).pipe(
          Stream.map(asEvent),
          Stream.merge(heartbeat, { haltStrategy: 'left' }),
        );
        return HttpServerResponse.stream(
          Stream.make('retry: 3000\n\n').pipe(
            Stream.concat(said),
            Stream.encodeText,
          ),
          {
            contentType: 'text/event-stream; charset=utf-8',
            headers: {
              Connection: 'keep-alive',
              'X-Accel-Buffering': 'no',
              // Short messages, and packing would take memory for every tab.
              'Content-Encoding': 'identity',
            },
          },
        );
      }),
    );
  }),
);

/**
 * `GET /events?market=…`: one connection per tab. Whoever is signed in hears
 * what is for them, and everybody what is public in the market they look at.
 */
export const liveRoutes = routesOf(LiveApi).pipe(Layer.provide(handlers));

// JSON has no line breaks of its own, which would end the message.
const asEvent = ({ topic, message }: LiveMessage) =>
  `event: ${topic}\ndata: ${JSON.stringify(message)}\n\n`;

const heartbeat = Stream.fromSchedule(Schedule.spaced(HEARTBEAT)).pipe(
  Stream.map(() => ':\n\n'),
);
