import { Effect, Option } from 'effect';
import { HttpServerRequest } from 'effect/http';

/** Where a request came from, to count what goes wrong. No proof of anything. */
export const clientAddress = Effect.map(
  HttpServerRequest.HttpServerRequest,
  ({ remoteAddress }) => Option.getOrElse(remoteAddress, () => ''),
);
