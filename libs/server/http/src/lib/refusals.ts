import { Schema, SchemaGetter } from 'effect';
import { HttpApiSchema } from 'effect/http-api';
import {
  Conflict,
  Invalid,
  NotFound,
  NotPossible,
  SourceUnavailable,
} from '@marketplace/core/sources/util';

export { Conflict, Invalid, NotFound, NotPossible, SourceUnavailable };

const message = Schema.String;

export class Unreadable extends Schema.TaggedError<Unreadable>()('Unreadable', {
  message,
}) {}

export class NotSignedIn extends Schema.TaggedError<NotSignedIn>()(
  'NotSignedIn',
  { message },
) {}

export class Forbidden extends Schema.TaggedError<Forbidden>()('Forbidden', {
  message,
}) {}

export class TooMany extends Schema.TaggedError<TooMany>()('TooMany', {
  message,
}) {}

export class TooLarge extends Schema.TaggedError<TooLarge>()('TooLarge', {
  message,
}) {}

/** We could do it, but not right now. */
export class Unavailable extends Schema.TaggedError<Unavailable>()(
  'Unavailable',
  { message },
) {}

/** For everybody who isn't allowed to, without saying what they would find. */
export const noAccess = () =>
  new Forbidden({ message: "You don't have access to this" });

/** What people read when it is our fault. Never the words of another system. */
export const OUR_FAULT = 'Something went wrong on our side';

type Worded = Schema.Codec<{ readonly message: string }, unknown>;

/** Goes out as `{ message }` with its status, and comes back as the same error. */
const worded = <Refused extends { readonly message: string }>(
  error: Schema.Codec<Refused, unknown> &
    (new (words: { readonly message: string }) => Refused),
  status: number,
  say: (refused: Refused) => string = ({ message }) => message,
) =>
  Schema.Struct({ message }).pipe(
    Schema.decodeTo(Schema.instanceOf(error), {
      decode: SchemaGetter.transform((words) => new error(words)),
      encode: SchemaGetter.transform((refused: Refused) => ({
        message: say(refused),
      })),
    }),
    HttpApiSchema.status(status),
  );

/**
 * Every way our server says no, with its status. Each endpoint may use all of
 * them, so a check can be written once and used anywhere.
 */
export const refusals = [
  worded(Unreadable, 400),
  worded(NotSignedIn, 401),
  worded(Forbidden, 403),
  worded(NotFound, 404),
  worded(NotPossible, 405),
  worded(Conflict, 409),
  worded(TooLarge, 413),
  worded(Invalid, 422),
  worded(TooMany, 429),
  worded(Unavailable, 503),
  worded(SourceUnavailable, 500, () => OUR_FAULT),
] as const;

/** A reason people may read, unless it is `SourceUnavailable`. */
export type Refusal =
  | Unreadable
  | NotSignedIn
  | Forbidden
  | NotFound
  | NotPossible
  | Conflict
  | TooLarge
  | Invalid
  | TooMany
  | Unavailable
  | SourceUnavailable;

export type { Worded };
