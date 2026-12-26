import { Schema } from 'effect';
import { HttpApiSchema } from 'effect/http-api';
import { KB, maybe, textUpTo } from '@marketplace/server/http';

/** What goes in and out of the routes below `/session`. */

/** Only these reach the browser, whatever a source adds to a person. */
export const user = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  organization: maybe(Schema.String),
  permissions: Schema.Array(Schema.String),
});

/** Signed in, or one question left. */
export const admitted = [
  user.pipe(HttpApiSchema.status(201)),
  Schema.Struct({ needs: Schema.Literal('code') }).pipe(
    HttpApiSchema.status(202),
  ),
] as const;

export const sentCode = Schema.Struct({ code: maybe(Schema.String) }).pipe(
  HttpApiSchema.status(202),
);

export const email = textUpTo(200, 3).check(Schema.isPattern(/@/));
/** Whatever it was when they chose it. */
export const password = textUpTo(200, 1);
/** Long beats complicated. */
export const newPassword = textUpTo(200, 10);
export const code = textUpTo(20, 6);

/** Nobody needs more to say who they are. */
export const SMALL = 4 * KB;
