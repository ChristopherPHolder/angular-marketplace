import { Effect, Option, Schema } from 'effect';
import { Tool, Toolkit } from 'effect/ai';
import { HttpServerRequest } from 'effect/http';
import { CHANGE_TOPIC, LiveChange } from '@marketplace/core/realtime/util';
import {
  Conflict,
  Forbidden,
  Invalid,
  NotFound,
  NotSignedIn,
  Unreadable,
} from '@marketplace/server/http';
import { LiveHub } from '@marketplace/server/live';
import {
  Markets,
  OpenMarket,
  SEES_UNOPENED,
  letIn,
  noMarket,
} from '@marketplace/server/open-market';
import {
  NewMarket,
  NewMarkets,
  SEES_STUDIO,
  changeDraft,
  draftOf,
  marketsThat,
  openUp,
  presets,
  publishDraft,
  summarize,
} from '@marketplace/server/publishing';
import { asJsonSchema } from './as-json-schema';
import { withEdits } from './edits';
import { CurrentVisitor, allowedTo, can } from '@marketplace/server/session';
import {
  SECTIONS,
  SectionName,
  changesSchema,
  permissionToChange,
  schemaOf,
} from '@marketplace/server/versions';

/** Where a person looks over a market that isn't open, and opens it. */
const SET_UP_PAGE = 'studio/markets/set-up';
/** Where they see what an open market is about to show. */
const CHANGES_PAGE = 'studio/publishing/changes';

/** What we say no with, as a result the agent can read and act on. */
const failure = Schema.Union([
  Unreadable,
  NotSignedIn,
  Forbidden,
  NotFound,
  Conflict,
  Invalid,
]);
const dependencies = [CurrentVisitor, HttpServerRequest.HttpServerRequest];

const market = Schema.String.annotate({
  description: 'The address of the market, such as `low-tide`',
});
const revision = Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
  description:
    'The revision of the draft this is based on, as the last answer about the market gave it',
});
const Section = Schema.Literals(SECTIONS);

const Edit = Schema.Struct({
  at: Schema.String.check(Schema.isPattern(/^\/./)).annotate({
    description:
      'Where it is, as a JSON Pointer that begins with the section, such as `/theme/colors/primary` or `/navigation/0/label`. `-` is the end of a list',
  }),
  value: Schema.optionalKey(Schema.Json).annotate({
    description: 'What belongs there. Without it, what is there goes away',
  }),
});

const State = Schema.Struct({
  market: Schema.String,
  name: Schema.String,
  /** Without it, only the people who run markets see any of it. */
  isOpen: Schema.Boolean,
  revision: Schema.Int,
  /** The sections that aren't what everybody sees yet. */
  changed: Schema.Array(Schema.String),
  /** What keeps it from being published. */
  problems: Schema.Array(
    Schema.Struct({ section: Schema.String, text: Schema.String }),
  ),
  /** The sections that were asked for, as the draft has them. */
  sections: Schema.Record(Schema.String, Schema.Json),
  /** Where a person who is signed in looks at the draft. */
  page: Schema.String,
});

export const marketTools = Toolkit.make(
  Tool.make('list_markets', {
    description:
      'Every market of this marketplace: the open ones, and those that are still being set up if you may see them.',
    success: Schema.Struct({
      markets: Schema.Array(
        Schema.Struct({
          market: Schema.String,
          name: Schema.String,
          description: Schema.String,
          preset: Schema.String,
          language: Schema.String,
          isOpen: Schema.Boolean,
        }),
      ),
    }),
    failure,
    dependencies,
  })
    .annotate(Tool.Readonly, true)
    .annotate(Tool.OpenWorld, false),
  Tool.make('list_presets', {
    description:
      'The looks a new market can start from: a frame, its most important pages and how they react.',
    success: Schema.Struct({
      presets: Schema.Array(
        Schema.Struct({ name: Schema.String, about: Schema.String }),
      ),
    }),
    failure,
    dependencies,
  })
    .annotate(Tool.Readonly, true)
    .annotate(Tool.OpenWorld, false),
  Tool.make('create_market', {
    description:
      'Starts a new market. It is closed: only the people who run markets see it, until `publish_market` opens it. Ask the person for everything here first.',
    parameters: NewMarket,
    success: State,
    failure,
    dependencies,
  })
    .annotate(Tool.Destructive, false)
    .annotate(Tool.OpenWorld, false),
  Tool.make('get_market', {
    description:
      'How far a market is: whether it is open, the revision of its draft, which sections changed, what is wrong with them, and where a person looks at it. Name sections to read them.',
    parameters: Schema.Struct({
      market,
      sections: Schema.optionalKey(Schema.Array(Section)).annotate({
        description: 'The sections to read, as the draft has them',
      }),
    }),
    success: State,
    failure,
    dependencies,
  })
    .annotate(Tool.Readonly, true)
    .annotate(Tool.OpenWorld, false),
  Tool.make('describe_section', {
    description:
      'What a section of a market may hold, as JSON Schema. The names that mean something (of modules, pages, widgets, colors) are the ones in the section now: read it with `get_market` first.',
    parameters: Schema.Struct({ section: Section }),
    success: Schema.Struct({
      section: Schema.String,
      /** What somebody needs to change it. */
      permission: Schema.String,
      schema: Schema.Json,
    }),
    failure,
    dependencies,
  })
    .annotate(Tool.Readonly, true)
    .annotate(Tool.OpenWorld, false),
  Tool.make('change_market', {
    description:
      'Changes sections of the draft of a market: `changes` is by section, such as `{ "name": "Low Tide" }`. Each one is replaced as a whole, so send all of it; `null` gives a section back to what is published. Nobody but the people in its studio sees a draft.',
    parameters: Schema.Struct({
      market,
      revision,
      changes: changesSchema,
    }),
    success: State,
    failure,
    dependencies,
  })
    .annotate(Tool.Destructive, false)
    .annotate(Tool.OpenWorld, false),
  Tool.make('edit_market', {
    description:
      'Changes single values inside the draft of a market and leaves the rest of their sections alone: one color, one text, one entry of the menu. Better than `change_market` for anything small.',
    parameters: Schema.Struct({
      market,
      revision,
      edits: Schema.Array(Edit).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(100),
      ),
    }),
    success: State,
    failure,
    dependencies,
  })
    .annotate(Tool.Destructive, false)
    .annotate(Tool.OpenWorld, false),
  Tool.make('publish_market', {
    description:
      'Makes the draft what everybody sees, and opens a market that was still closed. Only after the person looked at `page` and said yes.',
    parameters: Schema.Struct({
      market,
      revision,
      note: Schema.optionalKey(Schema.String.check(Schema.isMaxLength(500))),
    }),
    success: State,
    failure,
    dependencies,
  }).annotate(Tool.OpenWorld, false),
);

/** The address people use for this server, as far as the request tells. */
const ownAddress = Effect.map(HttpServerRequest.HttpServerRequest, (request) =>
  Option.match(HttpServerRequest.toURL(request), {
    onNone: () => '',
    onSome: ({ origin }) => origin,
  }),
);

const stateOf = Effect.fnUntraced(function* (
  market: OpenMarket,
  asked: readonly SectionName[] = [],
) {
  const { revision, changes, problems, published, isOpen } =
    yield* draftOf(market);
  const drafted: Readonly<Record<string, unknown>> = {
    ...published,
    ...changes,
  };
  return {
    market: market.name,
    name: String(drafted['name']),
    isOpen,
    revision,
    changed: Object.keys(changes),
    problems,
    sections: Object.fromEntries(
      asked.map((section) => [section, drafted[section] ?? null]),
    ) as Readonly<Record<string, Schema.Json>>,
    page: `${yield* ownAddress}/${market.name}/${isOpen ? CHANGES_PAGE : SET_UP_PAGE}`,
  };
});

/**
 * What an agent does to a market, in the name of whoever let it in and with
 * nothing but their permissions. It is what the studio does too.
 */
export const marketToolHandlers = marketTools.toLayer(
  Effect.gen(function* () {
    const markets = yield* Markets;
    const made = yield* NewMarkets;
    const hub = yield* LiveHub;

    /** The pages the person has open show it too, without a reload. */
    const changed = Effect.fnUntraced(function* (
      market: OpenMarket,
      sections?: readonly SectionName[],
    ) {
      const { user } = yield* CurrentVisitor;
      const change: LiveChange = { kind: 'market', id: market.name };
      if (user) yield* hub.send(user.id, market.name, CHANGE_TOPIC, change);
      return yield* stateOf(market, sections);
    });

    /** One they may work on: a closed one isn't there for anybody else. */
    const found = Effect.fnUntraced(function* (address: string) {
      yield* allowedTo(...SEES_STUDIO);
      const market = yield* markets.find(address);
      if (!market) return yield* noMarket();
      yield* letIn(market);
      return market;
    });

    return marketTools.of({
      list_markets: Effect.fnUntraced(function* () {
        const all = yield* markets.all;
        const seesUnopened = can(yield* CurrentVisitor, SEES_UNOPENED);
        const open = yield* marketsThat(all, true);
        const waiting = seesUnopened ? yield* marketsThat(all, false) : [];
        const listed = Effect.fnUntraced(function* (
          some: readonly OpenMarket[],
          isOpen: boolean,
        ) {
          const summaries = yield* Effect.forEach(some, summarize);
          return summaries.map(
            ({ market, name, description, preset, language }) => ({
              market,
              name,
              description,
              preset,
              language,
              isOpen,
            }),
          );
        });
        return {
          markets: [
            ...(yield* listed(open, true)),
            ...(yield* listed(waiting, false)),
          ],
        };
      }),
      list_presets: () =>
        Effect.succeed({
          presets: presets.map(({ name, about }) => ({ name, about })),
        }),
      create_market: Effect.fnUntraced(function* (wanted) {
        yield* allowedTo('studio.markets.manage');
        return yield* stateOf(yield* made.start(wanted));
      }),
      get_market: Effect.fnUntraced(function* ({ market, sections }) {
        return yield* stateOf(yield* found(market), sections);
      }),
      describe_section: ({ section }) =>
        Effect.sync(() => ({
          section,
          permission: permissionToChange(section),
          schema: asJsonSchema(schemaOf(section)),
        })),
      change_market: Effect.fnUntraced(function* (asked) {
        const market = yield* found(asked.market);
        yield* changeDraft(market, asked.revision, asked.changes);
        return yield* changed(
          market,
          Object.keys(asked.changes) as SectionName[],
        );
      }),
      edit_market: Effect.fnUntraced(function* (asked) {
        const market = yield* found(asked.market);
        const { published, changes } = yield* draftOf(market);
        const edited = yield* withEdits(
          { ...published, ...changes },
          asked.edits,
        );
        const sections = Object.keys(edited) as SectionName[];
        const wanted = yield* Schema.decodeUnknownEffect(changesSchema)(
          edited,
        ).pipe(Effect.mapError(({ message }) => new Unreadable({ message })));
        yield* changeDraft(market, asked.revision, wanted);
        return yield* changed(market, sections);
      }),
      publish_market: Effect.fnUntraced(function* ({
        market: address,
        revision,
        note,
      }) {
        const market = yield* found(address);
        if (yield* market.isOpen) {
          yield* allowedTo('studio.publishing.manage');
          yield* publishDraft(market, revision, note);
        } else {
          yield* allowedTo('studio.markets.manage');
          yield* openUp(market, revision);
        }
        return yield* changed(market);
      }),
    });
  }),
);
