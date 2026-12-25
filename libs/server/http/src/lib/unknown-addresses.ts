import { Effect } from 'effect';
import { HttpRouter } from 'effect/http';
import { NotFound } from './refusals';
import { sayInJson } from './in-our-words';

/** For everything under `/api` that nobody answers. */
export const unknownAddresses = HttpRouter.add(
  '*',
  '/api/*',
  Effect.sync(() => sayInJson(404, new NotFound().message)),
);
