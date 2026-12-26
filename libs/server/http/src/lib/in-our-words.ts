import { Cause, Effect, Predicate } from 'effect';
import { HttpServerError, HttpServerResponse } from 'effect/http';
import { HttpApiError } from 'effect/http-api';
import { NotFound, OUR_FAULT, TooLarge, Unreadable } from './refusals';

type Answer<E, R> = Effect.Effect<HttpServerResponse.HttpServerResponse, E, R>;

const unreadable = () => new Unreadable({ message: "We can't read that" });
const tooLarge = () => new TooLarge({ message: 'That is too much at once' });

/** Always JSON, and never a stack trace or the words of another system. */
export const sayInJson = (status: number, message: string) =>
  HttpServerResponse.jsonUnsafe({ message }, { status });

type Worded<E> =
  | Exclude<E, HttpApiError.HttpApiSchemaError>
  | NotFound
  | Unreadable
  | TooLarge;

/**
 * Turns whatever goes wrong around an endpoint into something people may read.
 * What is our own fault is logged and says nothing about itself.
 */
export const inOurWords = <E, R>(answer: Answer<E, R>): Answer<Worded<E>, R> =>
  answer.pipe(
    Effect.map(aboutItsKind),
    Effect.tapError((error) =>
      Predicate.isTagged(error, 'SourceUnavailable')
        ? Effect.logError(error)
        : Effect.void,
    ),
    Effect.catch((error): Answer<Worded<E>, never> => {
      if (!HttpApiError.HttpApiSchemaError.is(error)) {
        return Effect.fail(error as Worded<E>);
      }
      switch (error.kind) {
        // An address nobody has, such as `/markets/sneakers/unicorns`.
        case 'Params':
          return Effect.fail(new NotFound());
        // We answered something else than we said we would.
        case 'Body':
        case 'ResponseHeaders':
          return ourFault(Cause.die(error));
        default:
          return Effect.fail(unreadable());
      }
    }),
    Effect.catchDefect(
      (defect): Answer<Worded<E>, never> =>
        HttpServerError.isHttpServerError(defect) &&
        defect.reason._tag === 'RequestParseError'
          ? Effect.fail(
              defect.reason.reason === 'BodyTooLarge'
                ? tooLarge()
                : unreadable(),
            )
          : ourFault(Cause.die(defect)),
    ),
  );

const ourFault = (cause: Cause.Cause<unknown>) =>
  Effect.logError(cause).pipe(Effect.as(sayInJson(500, OUR_FAULT)));

/** Effect says this one itself, in plain text. */
const aboutItsKind = (response: HttpServerResponse.HttpServerResponse) =>
  response.status === 415
    ? sayInJson(415, "We can't read this kind of file")
    : response;
