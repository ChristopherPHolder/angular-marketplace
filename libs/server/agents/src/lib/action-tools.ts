import { Context, Effect, Schema, Scope } from 'effect';
import { Tool, Toolkit } from 'effect/ai';
import { HttpEffect, HttpRouter, HttpServerRequest } from 'effect/http';
import { HttpApiEndpoint } from 'effect/http-api';
import {
  DescribedEndpoints,
  DescribedEndpoint,
  Does,
  NotForAgents,
  NotFound,
  Unreadable,
  ruleOf,
  ownAddress,
} from '@marketplace/server/http';
import {
  Access,
  CurrentVisitor,
  InNameOf,
  passes,
} from '@marketplace/server/session';
import { asJsonSchema } from './as-json-schema';

/** More than that is a page nobody reads, and it fills up what an agent knows. */
const MOST_LETTERS = 60_000;

/** Somebody said no, in words that are for people too. */
class Refused extends Schema.TaggedError<Refused>()('Refused', {
  message: Schema.String,
  status: Schema.Int,
}) {}

const failure = Schema.Union([Refused, NotFound, Unreadable]);
const dependencies = [CurrentVisitor, HttpServerRequest.HttpServerRequest];

const values = Schema.Record(
  Schema.String,
  Schema.Union([Schema.String, Schema.Finite, Schema.Boolean]),
);
const action = Schema.String.annotate({
  description: 'Its name, as `find_actions` gives it, such as `reports.whole`',
});
const Asked = {
  action,
  market: Schema.optionalKey(Schema.String).annotate({
    description: 'The address of the market it is about, such as `sneakers`',
  }),
  path: Schema.optionalKey(values).annotate({
    description: 'What belongs into its address, apart from the market',
  }),
  query: Schema.optionalKey(values),
};
const Answer = Schema.Struct({ answer: Schema.Json });

const Action = Schema.Struct({
  action: Schema.String,
  does: Schema.String,
  /** Run it with `read_action`. All others go with `run_action`. */
  onlyReads: Schema.Boolean,
});

/**
 * Whatever somebody can do in the app, as four tools. They go through the same
 * endpoints as the app, so nothing here knows what there is to do, and a new
 * endpoint is there for agents as soon as it is there at all.
 */
export const actionTools = Toolkit.make(
  Tool.make('find_actions', {
    description:
      'What you can do in this marketplace for the person, apart from setting up markets: read its numbers, look after listings, orders, claims, messages and reviews, change settings, and everything else the app does. Only what they may do themselves is in here. Say what it is about to get fewer, such as `refund` or `revenue`.',
    parameters: Schema.Struct({
      about: Schema.optionalKey(Schema.String.check(Schema.isMaxLength(200))),
    }),
    success: Schema.Struct({ actions: Schema.Array(Action) }),
    failure,
    dependencies,
  })
    .annotate(Tool.Readonly, true)
    .annotate(Tool.OpenWorld, false),
  Tool.make('describe_action', {
    description:
      'What an action takes and what it answers, as JSON Schema. Look before you run one for the first time.',
    parameters: Schema.Struct({ action }),
    success: Schema.Struct({
      ...Action.fields,
      address: Schema.String,
      path: Schema.optionalKey(Schema.Json),
      query: Schema.optionalKey(Schema.Json),
      body: Schema.optionalKey(Schema.Json),
      answers: Schema.Json,
    }),
    failure,
    dependencies,
  })
    .annotate(Tool.Readonly, true)
    .annotate(Tool.OpenWorld, false),
  Tool.make('read_action', {
    description:
      'Runs an action that only reads, such as a report or a list. Nothing changes.',
    parameters: Schema.Struct(Asked),
    success: Answer,
    failure,
    dependencies,
  })
    .annotate(Tool.Readonly, true)
    .annotate(Tool.OpenWorld, false),
  Tool.make('run_action', {
    description:
      'Runs an action that changes something, at once and for real: there is no draft. Ask the person first when it costs money, can’t be taken back, or when somebody else gets to see it, such as an answer to a review.',
    parameters: Schema.Struct({
      ...Asked,
      body: Schema.optionalKey(Schema.Json),
    }),
    success: Answer,
    failure,
    dependencies,
  }).annotate(Tool.OpenWorld, false),
);

const onlyReads = ({ method }: HttpApiEndpoint.Top) => method === 'GET';

const shown = ({ id, endpoint }: DescribedEndpoint) => ({
  action: id,
  does: ruleOf(endpoint, Does),
  onlyReads: onlyReads(endpoint),
});

/** The ones with most of the words first. All of them where no word fits. */
function about(
  actions: readonly DescribedEndpoint[],
  text: string,
): readonly DescribedEndpoint[] {
  const words = text.toLowerCase().match(/[\p{L}\d]{3,}/gu) ?? [];
  const found = actions
    .map((one) => {
      const { action, does } = shown(one);
      const said = `${action} ${one.endpoint.path} ${does}`.toLowerCase();
      // `refunds` is about a `refund` too.
      const fits = words.filter((word) =>
        said.includes(word.replace(/s$/, '')),
      );
      return { one, fits: fits.length };
    })
    .filter(({ fits }) => fits)
    .sort((one, other) => other.fits - one.fits);
  return found.length ? found.map(({ one }) => one) : actions;
}

/** `/markets/:market/:entities` with its values, or the name of one that is missing. */
function addressOf(
  { path }: HttpApiEndpoint.Top,
  given: Readonly<Record<string, unknown>>,
): { readonly address: string } | { readonly missing: string } {
  let missing: string | undefined;
  const address = path.replace(/:(\w+)/g, (_, name: string) => {
    const value = given[name];
    if (value === undefined || value === '') missing ??= name;
    return encodeURIComponent(`${value}`);
  });
  return missing ? { missing } : { address };
}

/** Our answers never say which part of a body is wrong. An agent has to know. */
const whatIsWrong = Effect.fnUntraced(function* (
  endpoint: HttpApiEndpoint.Top,
  body: unknown,
) {
  const [schema] = [...endpoint.payload.values()].flatMap(
    ({ schemas }) => schemas,
  );
  if (!schema) return '';
  return yield* Schema.decodeUnknownEffect(
    schema as Schema.Codec<unknown, unknown>,
  )(body).pipe(
    Effect.as(''),
    Effect.catch(({ message }) => Effect.succeed(message)),
  );
});

export const actionToolHandlers = actionTools.toLayer(
  Effect.gen(function* () {
    const endpoints = (yield* DescribedEndpoints) ?? [];
    const router = yield* HttpRouter.HttpRouter;
    const surroundings = yield* Effect.context();

    // Later than this layer: the other routes may still be on their way.
    const mine = Effect.map(CurrentVisitor, (visitor) =>
      endpoints.filter(
        ({ endpoint }) =>
          !ruleOf(endpoint, NotForAgents) &&
          passes(ruleOf(endpoint, Access), visitor),
      ),
    );
    const named = Effect.fnUntraced(function* (id: string) {
      const found = (yield* mine).find((one) => one.id === id);
      if (found) return found;
      return yield* new NotFound({
        message: `There is no action ${id} for this person. \`find_actions\` has those there are`,
      });
    });

    const run = Effect.fnUntraced(function* (
      { endpoint }: DescribedEndpoint,
      asked: {
        readonly market?: string;
        readonly path?: Readonly<Record<string, unknown>>;
        readonly query?: Readonly<Record<string, unknown>>;
        readonly body?: unknown;
      },
    ) {
      const { market, path, query = {}, body } = asked;
      const found = addressOf(endpoint, { market, ...path });
      if ('missing' in found) {
        const { missing } = found;
        return yield* new Unreadable({
          message: `Say which \`${missing}\`${missing === 'market' ? '' : ' in `path`'}`,
        });
      }
      const url = new URL(
        found.address,
        (yield* ownAddress) || 'http://localhost',
      );
      for (const [name, value] of Object.entries(query)) {
        url.searchParams.set(name, `${value}`);
      }
      const request = new Request(url, {
        method: endpoint.method,
        headers: {
          // Answers hold links, and a request made here has no host of its own.
          host: url.host,
          ...(market && { 'x-market': market }),
          ...(body !== undefined && { 'content-type': 'application/json' }),
        },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      const answer = HttpEffect.toWebHandlerWith<
        never,
        HttpServerRequest.HttpServerRequest | Scope.Scope,
        never
      >(Context.add(surroundings, InNameOf, yield* CurrentVisitor))(
        router.asHttpEffect(),
      );
      // To its end: whoever asked may be gone, and half a change is worse.
      const { text, status, ok } = yield* Effect.promise(async () => {
        const response = await answer(request);
        const { status, ok } = response;
        return { status, ok, text: await response.text() };
      });
      if (!ok) {
        const said = messageIn(text);
        const wrong = status === 400 ? yield* whatIsWrong(endpoint, body) : '';
        return yield* new Refused({
          message: wrong ? `${said}: ${wrong}` : said,
          status,
        });
      }
      if (text.length > MOST_LETTERS) {
        return yield* new Unreadable({
          message: `The answer has ${text.length} letters. Ask for less, such as with a smaller \`pageSize\` or a filter`,
        });
      }
      return { answer: asJson(text) };
    });

    return actionTools.of({
      find_actions: Effect.fnUntraced(function* ({ about: text }) {
        const actions = yield* mine;
        return {
          actions: (text ? about(actions, text) : actions).map(shown),
        };
      }),
      describe_action: Effect.fnUntraced(function* ({ action }) {
        const one = yield* named(action);
        const { path, params, query, payload, success } = one.endpoint;
        const [body] = [...payload.values()].flatMap(({ schemas }) => schemas);
        const [answers] = success;
        return {
          ...shown(one),
          address: path,
          ...(params && { path: asJsonSchema(params) }),
          ...(query && { query: asJsonSchema(query) }),
          ...(body && { body: orOpen(asJsonSchema(body)) }),
          answers: answers ? orOpen(asJsonSchema(answers)) : null,
        };
      }),
      read_action: Effect.fnUntraced(function* (asked) {
        const one = yield* named(asked.action);
        if (!onlyReads(one.endpoint)) {
          return yield* new Unreadable({
            message: 'This one changes something. Run it with `run_action`',
          });
        }
        return yield* run(one, asked);
      }),
      run_action: Effect.fnUntraced(function* (asked) {
        return yield* run(yield* named(asked.action), asked);
      }),
    });
  }),
);

/** Some things have fields that only their market knows. */
const orOpen = (schema: Schema.Json): Schema.Json =>
  Object.keys(schema as object).length
    ? schema
    : { type: 'object', description: 'Fields as the thing itself has them' };

/** Some answers are text, such as a table, and some have nothing to say. */
function asJson(text: string): Schema.Json {
  if (!text) return null;
  try {
    return JSON.parse(text) as Schema.Json;
  } catch {
    return text;
  }
}

function messageIn(text: string): string {
  const said = asJson(text);
  return said && typeof said === 'object' && 'message' in said
    ? `${said['message']}`
    : 'That didn’t work';
}
