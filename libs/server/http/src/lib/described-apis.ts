import { Context, Effect, Layer } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import { ruleOf } from './endpoint-rules';

/**
 * What an endpoint is for, in the words of whoever wants something done. An
 * agent chooses by it, so it says what somebody gets or what changes, and where
 * the names come from that go into it:
 *
 * ```ts
 * HttpApiEndpoint.get('desk', '/desk', { … })
 *   .annotate(Does, 'The listings that wait for somebody to check them')
 * ```
 */
export const Does = Context.Reference<string>('marketplace/server/http/Does', {
  defaultValue: () => '',
});

/** Why an endpoint is only for people, or for the app itself. */
export const NotForAgents = Context.Reference<string>(
  'marketplace/server/http/NotForAgents',
  { defaultValue: () => '' },
);

export interface DescribedEndpoint {
  /** `<group>.<endpoint>`, such as `moderation.desk`. No other has the same. */
  readonly id: string;
  readonly endpoint: HttpApiEndpoint.Top;
}

/**
 * Every endpoint of this server. Agents find what they can do here, so it
 * fills itself: see `routesOf`. Nobody collects where nobody provides one.
 */
export const DescribedEndpoints = Context.Reference<
  DescribedEndpoint[] | undefined
>('marketplace/server/http/DescribedEndpoints', {
  defaultValue: () => undefined,
});

const endpointsOf = <Id extends string, Groups extends HttpApiGroup.Constraint>(
  api: HttpApi.HttpApi<Id, Groups>,
): readonly DescribedEndpoint[] =>
  // A group knows its own endpoints, and the type of all groups doesn't.
  (Object.values(api.groups) as unknown as readonly HttpApiGroup.Top[]).flatMap(
    ({ identifier, endpoints }) =>
      Object.values(endpoints).map((endpoint) => ({
        id: `${identifier}.${endpoint.identifier}`,
        endpoint,
      })),
  );

/** So nobody forgets the agents: such a server doesn't start. */
const check = (
  { id, endpoint }: DescribedEndpoint,
  all: readonly DescribedEndpoint[],
) => {
  if (!ruleOf(endpoint, Does) && !ruleOf(endpoint, NotForAgents)) {
    return Effect.die(
      new Error(
        `${id} doesn't say what it does. Annotate it with \`Does\`, or with \`NotForAgents\` and why`,
      ),
    );
  }
  return all.some((other) => other.id === id)
    ? Effect.die(new Error(`There are two endpoints called ${id}`))
    : Effect.void;
};

/**
 * The routes of an API. Always this one and never `HttpApiBuilder.layer`:
 * whatever somebody can do in the app, an agent can do for them, and this is
 * how it hears about it.
 */
export const routesOf = <
  Id extends string,
  Groups extends HttpApiGroup.Constraint,
>(
  api: HttpApi.HttpApi<Id, Groups>,
) =>
  Layer.merge(
    HttpApiBuilder.layer(api),
    Layer.effectDiscard(
      Effect.gen(function* () {
        const all = yield* DescribedEndpoints;
        if (!all) return;
        for (const one of endpointsOf(api)) {
          yield* check(one, all);
          all.push(one);
        }
      }),
    ),
  );
