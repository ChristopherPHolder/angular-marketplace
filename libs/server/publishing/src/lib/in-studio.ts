import { Effect, Layer } from 'effect';
import { HttpApiMiddleware } from 'effect/http-api';
import { domains } from '@marketplace/server/domains';
import { refusals } from '@marketplace/server/http';
import { CurrentVisitor, allowedTo } from '@marketplace/server/session';

const LOOK = domains
  .filter(({ module }) => module.startsWith('studio/'))
  .map(({ view }) => view);

/** Everybody who works in the studio sees the draft, whatever part of it is theirs. */
export class InStudio extends HttpApiMiddleware.Service<
  InStudio,
  { requires: CurrentVisitor }
>()('marketplace/server/publishing/InStudio', { error: refusals }) {
  static readonly layer = Layer.succeed(InStudio, (endpoint) =>
    Effect.andThen(allowedTo(...LOOK), endpoint),
  );
}
