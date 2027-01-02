import { Effect, Option } from 'effect';
import { HttpServerRequest } from 'effect/http';

/** The address people use for this server, as far as the request tells. */
export const ownAddress = Effect.map(
  HttpServerRequest.HttpServerRequest,
  (request) =>
    Option.match(HttpServerRequest.toURL(request), {
      onNone: () => '',
      onSome: ({ origin }) => origin,
    }),
);
