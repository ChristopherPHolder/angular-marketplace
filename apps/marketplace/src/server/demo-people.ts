import { Effect, Schema } from 'effect';
import { HttpRouter, HttpServerResponse } from 'effect/http';

export interface DemoPerson {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly password: string;
  readonly role: string;
}

/** Whatever else a source knows about them stays here. */
const Shown = Schema.Struct({
  name: Schema.String,
  email: Schema.String,
  password: Schema.String,
  role: Schema.String,
});

const show = HttpServerResponse.schemaJson(Schema.Array(Shown));
const headers = { 'cache-control': 'public, max-age=60' };

/** Who the demo can be tried as. The same for everybody. */
export const demoPeopleRoute = (people: readonly DemoPerson[]) =>
  HttpRouter.add(
    'GET',
    '/api/demo-people',
    Effect.orDie(show(people, { headers })),
  );
