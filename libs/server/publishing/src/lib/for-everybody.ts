import { Schema } from 'effect';
import { HttpApiSchema } from 'effect/http-api';

const CACHE = 'cache-control';

/** An answer that is the same for everybody, so others may keep it as well. */
export const forEverybody = <Answer extends Schema.Top>(answer: Answer) =>
  HttpApiSchema.WithHeaders(answer, { [CACHE]: Schema.String });

/** @param cache how long, as in `Cache-Control` */
export const kept = <Answer>(cache: string, body: Answer) =>
  HttpApiSchema.withHeaders({ body, headers: { [CACHE]: cache } });
