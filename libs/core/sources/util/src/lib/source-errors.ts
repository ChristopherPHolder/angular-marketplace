import { Effect, Schema } from 'effect';

const message = Schema.String;

/** It doesn't exist, or is none of their business. */
export class NotFound extends Schema.TaggedError<NotFound>()('NotFound', {
  message: message.pipe(
    Schema.withConstructorDefault(Effect.succeed("This doesn't exist")),
  ),
}) {}

/** This system never does this, whoever asks. */
export class NotPossible extends Schema.TaggedError<NotPossible>()(
  'NotPossible',
  { message },
) {}

/** It isn't allowed now: it was decided already, or somebody was faster. */
export class Conflict extends Schema.TaggedError<Conflict>()('Conflict', {
  message,
}) {}

/** Readable, but it makes no sense. */
export class Invalid extends Schema.TaggedError<Invalid>()('Invalid', {
  message,
}) {}

/**
 * A system doesn't answer, or refuses for a reason that is between it and us.
 * People never read its words. Trying again later can help.
 */
export class SourceUnavailable extends Schema.TaggedError<SourceUnavailable>()(
  'SourceUnavailable',
  {
    message,
    /** What it answered, or nothing when it didn't. */
    status: Schema.optionalKey(Schema.Int),
    cause: Schema.optionalKey(Schema.Defect()),
  },
) {}

/** Everything that can go wrong with a source. */
export type SourceError =
  | NotFound
  | NotPossible
  | Conflict
  | Invalid
  | SourceUnavailable;
